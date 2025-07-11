"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createPasswordEntry = createPasswordEntry;
exports.getPasswordEntries = getPasswordEntries;
exports.getPasswordEntryById = getPasswordEntryById;
exports.updatePasswordEntry = updatePasswordEntry;
exports.deletePasswordEntry = deletePasswordEntry;
exports.updateLastAccessed = updateLastAccessed;
exports.getPasswordsByCategory = getPasswordsByCategory;
exports.searchPasswords = searchPasswords;
const database_1 = __importDefault(require("@/config/database"));
const encryption_1 = require("@/utils/encryption");
const errorHandler_1 = require("@/middleware/errorHandler");
const config_1 = require("@/config");
/**
 * Create a new password entry
 */
async function createPasswordEntry(userId, data) {
    // Encrypt the password fields
    const encryptedData = encryptPasswordFields(data.fields, userId);
    const passwordEntry = await database_1.default.passwordEntry.create({
        data: {
            userId,
            categoryId: data.categoryId || null,
            title: data.title,
            encryptedData,
            notes: data.notes || null,
        },
        select: {
            id: true,
            userId: true,
            categoryId: true,
            title: true,
            encryptedData: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
        },
    });
    return passwordEntry;
}
/**
 * Get paginated password entries for a user
 */
async function getPasswordEntries(userId, options) {
    const { page = 1, limit = 10, search, categoryId, includeCategory = false } = options;
    const skip = (page - 1) * limit;
    // Build where clause
    const where = {
        userId,
        ...(categoryId && { categoryId }),
        ...(search && {
            OR: [
                { title: { contains: search, mode: 'insensitive' } },
                { notes: { contains: search, mode: 'insensitive' } },
            ],
        }),
    };
    // Get total count
    const total = await database_1.default.passwordEntry.count({ where });
    // Get entries
    const entries = await database_1.default.passwordEntry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { updatedAt: 'desc' },
        select: {
            id: true,
            userId: true,
            categoryId: true,
            title: true,
            encryptedData: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
            ...(includeCategory && {
                category: {
                    select: {
                        id: true,
                        name: true,
                        color: true,
                        icon: true,
                    },
                },
            }),
        },
    });
    const totalPages = Math.ceil(total / limit);
    return {
        data: entries,
        pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        },
    };
}
/**
 * Get a single password entry by ID
 */
async function getPasswordEntryById(id, userId, decrypt = false) {
    const entry = await database_1.default.passwordEntry.findFirst({
        where: { id, userId },
        select: {
            id: true,
            userId: true,
            categoryId: true,
            title: true,
            encryptedData: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
            category: {
                select: {
                    id: true,
                    name: true,
                    color: true,
                    icon: true,
                },
            },
        },
    });
    if (!entry) {
        (0, errorHandler_1.throwNotFoundError)('Password entry not found');
    }
    // If decrypt is requested, decrypt the data
    if (decrypt) {
        const decryptedFields = decryptPasswordFields(entry.encryptedData, userId);
        return {
            ...entry,
            decryptedData: decryptedFields,
        };
    }
    return entry;
}
/**
 * Update a password entry
 */
async function updatePasswordEntry(id, userId, data) {
    // Verify ownership
    const existingEntry = await database_1.default.passwordEntry.findFirst({
        where: { id, userId },
        select: { id: true },
    });
    if (!existingEntry) {
        (0, errorHandler_1.throwNotFoundError)('Password entry not found');
    }
    // Prepare update data
    const updateData = {
        ...(data.title && { title: data.title }),
        ...(data.categoryId !== undefined && { categoryId: data.categoryId }),
        ...(data.notes !== undefined && { notes: data.notes }),
    };
    // Encrypt new fields if provided
    if (data.fields) {
        updateData.encryptedData = encryptPasswordFields(data.fields, userId);
    }
    const updatedEntry = await database_1.default.passwordEntry.update({
        where: { id },
        data: updateData,
        select: {
            id: true,
            userId: true,
            categoryId: true,
            title: true,
            encryptedData: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
        },
    });
    return updatedEntry;
}
/**
 * Delete a password entry
 */
async function deletePasswordEntry(id, userId) {
    const entry = await database_1.default.passwordEntry.findFirst({
        where: { id, userId },
        select: { id: true },
    });
    if (!entry) {
        (0, errorHandler_1.throwNotFoundError)('Password entry not found');
    }
    await database_1.default.passwordEntry.delete({
        where: { id },
    });
}
/**
 * Update last accessed timestamp
 */
async function updateLastAccessed(id, userId) {
    const entry = await database_1.default.passwordEntry.findFirst({
        where: { id, userId },
        select: { id: true },
    });
    if (entry) {
        await database_1.default.passwordEntry.update({
            where: { id },
            data: { lastAccessed: new Date() },
        });
    }
}
/**
 * Get passwords by category
 */
async function getPasswordsByCategory(categoryId, userId, options) {
    const { page = 1, limit = 10 } = options;
    const skip = (page - 1) * limit;
    // Verify category ownership
    const category = await database_1.default.category.findFirst({
        where: { id: categoryId, userId },
        select: { id: true },
    });
    if (!category) {
        (0, errorHandler_1.throwNotFoundError)('Category not found');
    }
    const where = { userId, categoryId };
    const total = await database_1.default.passwordEntry.count({ where });
    const entries = await database_1.default.passwordEntry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { updatedAt: 'desc' },
        select: {
            id: true,
            userId: true,
            categoryId: true,
            title: true,
            encryptedData: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
        },
    });
    const totalPages = Math.ceil(total / limit);
    return {
        data: entries,
        pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        },
    };
}
/**
 * Search passwords by title and notes
 */
async function searchPasswords(query, userId, options) {
    const { page = 1, limit = 10 } = options;
    const skip = (page - 1) * limit;
    const where = {
        userId,
        OR: [
            { title: { contains: query, mode: 'insensitive' } },
            { notes: { contains: query, mode: 'insensitive' } },
        ],
    };
    const total = await database_1.default.passwordEntry.count({ where });
    const entries = await database_1.default.passwordEntry.findMany({
        where,
        skip,
        take: limit,
        orderBy: { updatedAt: 'desc' },
        select: {
            id: true,
            userId: true,
            categoryId: true,
            title: true,
            encryptedData: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
            category: {
                select: {
                    id: true,
                    name: true,
                    color: true,
                    icon: true,
                },
            },
        },
    });
    const totalPages = Math.ceil(total / limit);
    return {
        data: entries,
        pagination: {
            page,
            limit,
            total,
            totalPages,
            hasNextPage: page < totalPages,
            hasPreviousPage: page > 1,
        },
    };
}
/**
 * Encrypt password fields for storage
 */
function encryptPasswordFields(fields, userId) {
    const data = { fields };
    const jsonData = JSON.stringify(data);
    return (0, encryption_1.encryptWithUserKey)(jsonData, userId, config_1.config.encryption.secret);
}
/**
 * Decrypt password fields from storage
 */
function decryptPasswordFields(encryptedData, userId) {
    try {
        const jsonData = (0, encryption_1.decryptWithUserKey)(encryptedData, userId, config_1.config.encryption.secret);
        return JSON.parse(jsonData);
    }
    catch (error) {
        throw new Error('Failed to decrypt password data');
    }
}
//# sourceMappingURL=passwordService.js.map
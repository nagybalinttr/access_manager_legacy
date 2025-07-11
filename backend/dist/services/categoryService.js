"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCategory = createCategory;
exports.getCategories = getCategories;
exports.getCategoryById = getCategoryById;
exports.updateCategory = updateCategory;
exports.deleteCategory = deleteCategory;
exports.getCategoryStats = getCategoryStats;
exports.getAllUserCategories = getAllUserCategories;
exports.getUserCategoryStats = getUserCategoryStats;
const database_1 = __importDefault(require("@/config/database"));
const errorHandler_1 = require("@/middleware/errorHandler");
/**
 * Create a new category
 */
async function createCategory(userId, data) {
    // Check if category with same name already exists for this user
    const existingCategory = await database_1.default.category.findFirst({
        where: {
            userId,
            name: data.name
        },
    });
    if (existingCategory) {
        throw new Error('Category with this name already exists');
    }
    const category = await database_1.default.category.create({
        data: {
            userId,
            name: data.name,
            color: data.color || '#3B82F6',
            icon: data.icon || null,
        },
        select: {
            id: true,
            userId: true,
            name: true,
            color: true,
            icon: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    return category;
}
/**
 * Get paginated categories for a user
 */
async function getCategories(userId, options) {
    const { page = 1, limit = 50, search, includeEntries = false } = options;
    const skip = (page - 1) * limit;
    // Build where clause
    const where = {
        userId,
        ...(search && {
            name: { contains: search, mode: 'insensitive' },
        }),
    };
    // Get total count
    const total = await database_1.default.category.count({ where });
    // Get categories
    const categories = await database_1.default.category.findMany({
        where,
        skip,
        take: limit,
        orderBy: { name: 'asc' },
        select: {
            id: true,
            userId: true,
            name: true,
            color: true,
            icon: true,
            createdAt: true,
            updatedAt: true,
            ...(includeEntries && {
                passwordEntries: {
                    select: {
                        id: true,
                        title: true,
                        createdAt: true,
                        updatedAt: true,
                        lastAccessed: true,
                    },
                    orderBy: { updatedAt: 'desc' },
                },
            }),
            _count: {
                select: {
                    passwordEntries: true,
                },
            },
        },
    });
    const totalPages = Math.ceil(total / limit);
    return {
        data: categories,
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
 * Get a single category by ID
 */
async function getCategoryById(id, userId, includeEntries = false) {
    const category = await database_1.default.category.findFirst({
        where: { id, userId },
        select: {
            id: true,
            userId: true,
            name: true,
            color: true,
            icon: true,
            createdAt: true,
            updatedAt: true,
            ...(includeEntries && {
                passwordEntries: {
                    select: {
                        id: true,
                        title: true,
                        notes: true,
                        createdAt: true,
                        updatedAt: true,
                        lastAccessed: true,
                    },
                    orderBy: { updatedAt: 'desc' },
                },
            }),
            _count: {
                select: {
                    passwordEntries: true,
                },
            },
        },
    });
    if (!category) {
        (0, errorHandler_1.throwNotFoundError)('Category not found');
    }
    return category;
}
/**
 * Update a category
 */
async function updateCategory(id, userId, data) {
    // Verify ownership
    const existingCategory = await database_1.default.category.findFirst({
        where: { id, userId },
        select: { id: true, name: true },
    });
    if (!existingCategory) {
        (0, errorHandler_1.throwNotFoundError)('Category not found');
    }
    // Check if new name conflicts with existing categories (if name is being changed)
    if (data.name && data.name !== existingCategory.name) {
        const nameConflict = await database_1.default.category.findFirst({
            where: {
                userId,
                name: data.name,
                id: { not: id },
            },
        });
        if (nameConflict) {
            throw new Error('Category with this name already exists');
        }
    }
    // Prepare update data
    const updateData = {};
    if (data.name !== undefined)
        updateData.name = data.name;
    if (data.color !== undefined)
        updateData.color = data.color;
    if (data.icon !== undefined)
        updateData.icon = data.icon;
    const updatedCategory = await database_1.default.category.update({
        where: { id },
        data: updateData,
        select: {
            id: true,
            userId: true,
            name: true,
            color: true,
            icon: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    return updatedCategory;
}
/**
 * Delete a category
 */
async function deleteCategory(id, userId) {
    const category = await database_1.default.category.findFirst({
        where: { id, userId },
        select: {
            id: true,
            _count: {
                select: {
                    passwordEntries: true,
                },
            },
        },
    });
    if (!category) {
        (0, errorHandler_1.throwNotFoundError)('Category not found');
    }
    // Check if category has password entries
    if (category._count.passwordEntries > 0) {
        // Instead of preventing deletion, we'll set categoryId to null for related passwords
        // This preserves the passwords but removes the category association
        await database_1.default.passwordEntry.updateMany({
            where: { categoryId: id },
            data: { categoryId: null },
        });
    }
    await database_1.default.category.delete({
        where: { id },
    });
}
/**
 * Get category statistics
 */
async function getCategoryStats(id, userId) {
    // Verify category ownership
    const category = await database_1.default.category.findFirst({
        where: { id, userId },
        select: { id: true },
    });
    if (!category) {
        (0, errorHandler_1.throwNotFoundError)('Category not found');
    }
    const [passwordCount, lastPassword, oldestPassword, recentlyAccessed] = await Promise.all([
        // Total password count
        database_1.default.passwordEntry.count({
            where: { categoryId: id },
        }),
        // Last password added
        database_1.default.passwordEntry.findFirst({
            where: { categoryId: id },
            orderBy: { createdAt: 'desc' },
            select: { createdAt: true },
        }),
        // Oldest password
        database_1.default.passwordEntry.findFirst({
            where: { categoryId: id },
            orderBy: { createdAt: 'asc' },
            select: { createdAt: true },
        }),
        // Recently accessed passwords (last 30 days)
        database_1.default.passwordEntry.count({
            where: {
                categoryId: id,
                lastAccessed: {
                    gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
                },
            },
        }),
    ]);
    return {
        passwordCount,
        lastPasswordAdded: lastPassword?.createdAt || null,
        oldestPassword: oldestPassword?.createdAt || null,
        recentlyAccessedCount: recentlyAccessed,
    };
}
/**
 * Get all categories for a user (simple list without pagination)
 */
async function getAllUserCategories(userId) {
    const categories = await database_1.default.category.findMany({
        where: { userId },
        orderBy: { name: 'asc' },
        select: {
            id: true,
            userId: true,
            name: true,
            color: true,
            icon: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    return categories;
}
/**
 * Get category usage statistics for a user
 */
async function getUserCategoryStats(userId) {
    const categories = await database_1.default.category.findMany({
        where: { userId },
        select: {
            id: true,
            _count: {
                select: {
                    passwordEntries: true,
                },
            },
        },
    });
    const totalCategories = categories.length;
    const categoriesWithPasswords = categories.filter(cat => cat._count.passwordEntries > 0).length;
    const emptyCategories = totalCategories - categoriesWithPasswords;
    const totalPasswords = categories.reduce((sum, cat) => sum + cat._count.passwordEntries, 0);
    const averagePasswordsPerCategory = totalCategories > 0 ? totalPasswords / totalCategories : 0;
    return {
        totalCategories,
        categoriesWithPasswords,
        emptyCategories,
        averagePasswordsPerCategory: Math.round(averagePasswordsPerCategory * 100) / 100,
    };
}
//# sourceMappingURL=categoryService.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.searchPasswordEntries = exports.getPasswordsByCategory = exports.deletePassword = exports.updatePassword = exports.getPasswordById = exports.getPasswords = exports.createPassword = void 0;
const errorHandler_1 = require("@/middleware/errorHandler");
const passwordService_1 = require("@/services/passwordService");
/**
 * Create a new password entry
 * POST /api/v1/passwords
 */
exports.createPassword = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const passwordEntry = await (0, passwordService_1.createPasswordEntry)(req.user.id, req.body);
    const response = {
        success: true,
        data: passwordEntry,
        message: 'Password entry created successfully',
    };
    res.status(201).json(response);
});
/**
 * Get all password entries for the authenticated user
 * GET /api/v1/passwords
 */
exports.getPasswords = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { page = 1, limit = 10, search, categoryId, includeCategory } = req.query;
    const queryOptions = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        search: search,
        categoryId: categoryId,
        includeCategory: includeCategory === 'true',
    };
    const result = await (0, passwordService_1.getPasswordEntries)(req.user.id, queryOptions);
    res.status(200).json(result);
});
/**
 * Get a specific password entry by ID
 * GET /api/v1/passwords/:id
 */
exports.getPasswordById = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { id } = req.params;
    const { decrypt = 'false' } = req.query;
    if (!id) {
        const response = {
            success: false,
            error: 'Password entry ID is required',
        };
        res.status(400).json(response);
        return;
    }
    const passwordEntry = await (0, passwordService_1.getPasswordEntryById)(id, req.user.id, decrypt === 'true');
    // Update last accessed timestamp
    await (0, passwordService_1.updateLastAccessed)(id, req.user.id);
    const response = {
        success: true,
        data: passwordEntry,
    };
    res.status(200).json(response);
});
/**
 * Update a password entry
 * PUT /api/v1/passwords/:id
 */
exports.updatePassword = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { id } = req.params;
    if (!id) {
        const response = {
            success: false,
            error: 'Password entry ID is required',
        };
        res.status(400).json(response);
        return;
    }
    const passwordEntry = await (0, passwordService_1.updatePasswordEntry)(id, req.user.id, req.body);
    const response = {
        success: true,
        data: passwordEntry,
        message: 'Password entry updated successfully',
    };
    res.status(200).json(response);
});
/**
 * Delete a password entry
 * DELETE /api/v1/passwords/:id
 */
exports.deletePassword = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { id } = req.params;
    if (!id) {
        const response = {
            success: false,
            error: 'Password entry ID is required',
        };
        res.status(400).json(response);
        return;
    }
    await (0, passwordService_1.deletePasswordEntry)(id, req.user.id);
    const response = {
        success: true,
        message: 'Password entry deleted successfully',
    };
    res.status(200).json(response);
});
/**
 * Get passwords by category
 * GET /api/v1/passwords/category/:categoryId
 */
exports.getPasswordsByCategory = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { categoryId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    if (!categoryId) {
        const response = {
            success: false,
            error: 'Category ID is required',
        };
        res.status(400).json(response);
        return;
    }
    const queryOptions = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
    };
    const result = await (0, passwordService_1.getPasswordsByCategory)(categoryId, req.user.id, queryOptions);
    res.status(200).json(result);
});
/**
 * Search passwords
 * GET /api/v1/passwords/search
 */
exports.searchPasswordEntries = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { q: query, page = 1, limit = 10 } = req.query;
    if (!query || typeof query !== 'string') {
        const response = {
            success: false,
            error: 'Search query is required',
        };
        res.status(400).json(response);
        return;
    }
    const queryOptions = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
    };
    const result = await (0, passwordService_1.searchPasswords)(query, req.user.id, queryOptions);
    res.status(200).json(result);
});
//# sourceMappingURL=passwordController.js.map
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCategoryStatistics = exports.deleteCategoryById = exports.updateCategoryDetails = exports.getCategoryDetails = exports.getUserCategories = exports.createNewCategory = void 0;
const errorHandler_1 = require("@/middleware/errorHandler");
const categoryService_1 = require("@/services/categoryService");
/**
 * Create a new category
 * POST /api/v1/categories
 */
exports.createNewCategory = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const category = await (0, categoryService_1.createCategory)(req.user.id, req.body);
    const response = {
        success: true,
        data: category,
        message: 'Category created successfully',
    };
    res.status(201).json(response);
});
/**
 * Get all categories for the authenticated user
 * GET /api/v1/categories
 */
exports.getUserCategories = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { page = 1, limit = 50, search, includeEntries } = req.query;
    const queryOptions = {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        search: search,
        includeEntries: includeEntries === 'true',
    };
    const result = await (0, categoryService_1.getCategories)(req.user.id, queryOptions);
    res.status(200).json(result);
});
/**
 * Get a specific category by ID
 * GET /api/v1/categories/:id
 */
exports.getCategoryDetails = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { id } = req.params;
    const { includeEntries = 'false' } = req.query;
    if (!id) {
        const response = {
            success: false,
            error: 'Category ID is required',
        };
        res.status(400).json(response);
        return;
    }
    const category = await (0, categoryService_1.getCategoryById)(id, req.user.id, includeEntries === 'true');
    const response = {
        success: true,
        data: category,
    };
    res.status(200).json(response);
});
/**
 * Update a category
 * PUT /api/v1/categories/:id
 */
exports.updateCategoryDetails = (0, errorHandler_1.asyncHandler)(async (req, res) => {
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
            error: 'Category ID is required',
        };
        res.status(400).json(response);
        return;
    }
    const category = await (0, categoryService_1.updateCategory)(id, req.user.id, req.body);
    const response = {
        success: true,
        data: category,
        message: 'Category updated successfully',
    };
    res.status(200).json(response);
});
/**
 * Delete a category
 * DELETE /api/v1/categories/:id
 */
exports.deleteCategoryById = (0, errorHandler_1.asyncHandler)(async (req, res) => {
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
            error: 'Category ID is required',
        };
        res.status(400).json(response);
        return;
    }
    await (0, categoryService_1.deleteCategory)(id, req.user.id);
    const response = {
        success: true,
        message: 'Category deleted successfully',
    };
    res.status(200).json(response);
});
/**
 * Get category statistics
 * GET /api/v1/categories/:id/stats
 */
exports.getCategoryStatistics = (0, errorHandler_1.asyncHandler)(async (req, res) => {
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
            error: 'Category ID is required',
        };
        res.status(400).json(response);
        return;
    }
    const stats = await (0, categoryService_1.getCategoryStats)(id, req.user.id);
    const response = {
        success: true,
        data: stats,
    };
    res.status(200).json(response);
});
//# sourceMappingURL=categoryController.js.map
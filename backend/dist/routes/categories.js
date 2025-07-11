"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const validation_1 = require("@/middleware/validation");
const auth_1 = require("@/middleware/auth");
const categoryController_1 = require("@/controllers/categoryController");
const schemas_1 = require("@/validators/schemas");
const router = (0, express_1.Router)();
// All category routes require authentication
router.use(auth_1.authenticate);
/**
 * @route   POST /api/v1/categories
 * @desc    Create a new category
 * @access  Private
 */
router.post('/', (0, validation_1.validateRequest)({ body: schemas_1.createCategorySchema }), categoryController_1.createNewCategory);
/**
 * @route   GET /api/v1/categories
 * @desc    Get all categories for authenticated user
 * @access  Private
 */
router.get('/', (0, validation_1.validateRequest)({ query: schemas_1.categoryQuerySchema }), categoryController_1.getUserCategories);
/**
 * @route   GET /api/v1/categories/:id
 * @desc    Get a specific category
 * @access  Private
 */
router.get('/:id', (0, validation_1.validateRequest)({
    params: schemas_1.categoryParamsSchema,
    query: zod_1.z.object({ includeEntries: zod_1.z.enum(['true', 'false']).optional() })
}), categoryController_1.getCategoryDetails);
/**
 * @route   PUT /api/v1/categories/:id
 * @desc    Update a category
 * @access  Private
 */
router.put('/:id', (0, validation_1.validateRequest)({
    params: schemas_1.categoryParamsSchema,
    body: schemas_1.updateCategorySchema
}), categoryController_1.updateCategoryDetails);
/**
 * @route   DELETE /api/v1/categories/:id
 * @desc    Delete a category
 * @access  Private
 */
router.delete('/:id', (0, validation_1.validateRequest)({ params: schemas_1.categoryParamsSchema }), categoryController_1.deleteCategoryById);
/**
 * @route   GET /api/v1/categories/:id/stats
 * @desc    Get category statistics
 * @access  Private
 */
router.get('/:id/stats', (0, validation_1.validateRequest)({ params: schemas_1.categoryParamsSchema }), categoryController_1.getCategoryStatistics);
exports.default = router;
//# sourceMappingURL=categories.js.map
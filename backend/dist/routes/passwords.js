"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const zod_1 = require("zod");
const validation_1 = require("@/middleware/validation");
const auth_1 = require("@/middleware/auth");
const passwordController_1 = require("@/controllers/passwordController");
const schemas_1 = require("@/validators/schemas");
const router = (0, express_1.Router)();
// All password routes require authentication
router.use(auth_1.authenticate);
/**
 * @route   POST /api/v1/passwords
 * @desc    Create a new password entry
 * @access  Private
 */
router.post('/', (0, validation_1.validateRequest)({ body: schemas_1.createPasswordEntrySchema }), passwordController_1.createPassword);
/**
 * @route   GET /api/v1/passwords
 * @desc    Get all password entries for authenticated user
 * @access  Private
 */
router.get('/', (0, validation_1.validateRequest)({ query: schemas_1.passwordEntryQuerySchema }), passwordController_1.getPasswords);
/**
 * @route   GET /api/v1/passwords/search
 * @desc    Search password entries
 * @access  Private
 */
router.get('/search', (0, validation_1.validateRequest)({ query: schemas_1.baseQuerySchema.extend({ q: zod_1.z.string().min(1) }) }), passwordController_1.searchPasswordEntries);
/**
 * @route   GET /api/v1/passwords/category/:categoryId
 * @desc    Get passwords by category
 * @access  Private
 */
router.get('/category/:categoryId', (0, validation_1.validateRequest)({
    params: schemas_1.passwordEntryParamsSchema.pick({ id: true }).extend({ categoryId: zod_1.z.string().cuid() }),
    query: schemas_1.passwordEntryQuerySchema
}), passwordController_1.getPasswordsByCategory);
/**
 * @route   GET /api/v1/passwords/:id
 * @desc    Get a specific password entry
 * @access  Private
 */
router.get('/:id', (0, validation_1.validateRequest)({
    params: schemas_1.passwordEntryParamsSchema,
    query: zod_1.z.object({ decrypt: zod_1.z.enum(['true', 'false']).optional() })
}), passwordController_1.getPasswordById);
/**
 * @route   PUT /api/v1/passwords/:id
 * @desc    Update a password entry
 * @access  Private
 */
router.put('/:id', (0, validation_1.validateRequest)({
    params: schemas_1.passwordEntryParamsSchema,
    body: schemas_1.updatePasswordEntrySchema
}), passwordController_1.updatePassword);
/**
 * @route   DELETE /api/v1/passwords/:id
 * @desc    Delete a password entry
 * @access  Private
 */
router.delete('/:id', (0, validation_1.validateRequest)({ params: schemas_1.passwordEntryParamsSchema }), passwordController_1.deletePassword);
exports.default = router;
//# sourceMappingURL=passwords.js.map
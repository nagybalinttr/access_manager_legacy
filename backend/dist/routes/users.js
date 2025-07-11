"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validation_1 = require("@/middleware/validation");
const auth_1 = require("@/middleware/auth");
const userController_1 = require("@/controllers/userController");
const schemas_1 = require("@/validators/schemas");
const router = (0, express_1.Router)();
// All user routes require authentication
router.use(auth_1.authenticate);
/**
 * @route   GET /api/v1/users/profile
 * @desc    Get user profile
 * @access  Private
 */
router.get('/profile', userController_1.getProfile);
/**
 * @route   PUT /api/v1/users/profile
 * @desc    Update user profile
 * @access  Private
 */
router.put('/profile', (0, validation_1.validateRequest)({ body: schemas_1.updateUserSchema }), userController_1.updateProfile);
/**
 * @route   POST /api/v1/users/change-password
 * @desc    Change user password
 * @access  Private
 */
router.post('/change-password', (0, validation_1.validateRequest)({ body: schemas_1.changePasswordSchema }), userController_1.changePassword);
/**
 * @route   DELETE /api/v1/users/account
 * @desc    Delete user account
 * @access  Private
 */
router.delete('/account', userController_1.deleteAccount);
/**
 * @route   GET /api/v1/users/stats
 * @desc    Get user statistics
 * @access  Private
 */
router.get('/stats', userController_1.getStats);
exports.default = router;
//# sourceMappingURL=users.js.map
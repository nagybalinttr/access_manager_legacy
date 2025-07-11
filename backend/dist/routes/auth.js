"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validation_1 = require("@/middleware/validation");
const auth_1 = require("@/middleware/auth");
const authController_1 = require("@/controllers/authController");
const schemas_1 = require("@/validators/schemas");
const router = (0, express_1.Router)();
/**
 * @route   POST /api/v1/auth/register
 * @desc    Register a new user
 * @access  Public
 */
router.post('/register', (0, validation_1.validateRequest)({ body: schemas_1.registerSchema }), authController_1.register);
/**
 * @route   POST /api/v1/auth/login
 * @desc    Login user
 * @access  Public
 */
router.post('/login', (0, validation_1.validateRequest)({ body: schemas_1.loginSchema }), authController_1.login);
/**
 * @route   POST /api/v1/auth/logout
 * @desc    Logout user
 * @access  Private
 */
router.post('/logout', auth_1.authenticate, (0, validation_1.validateRequest)({ body: schemas_1.refreshTokenSchema }), authController_1.logout);
/**
 * @route   POST /api/v1/auth/refresh
 * @desc    Refresh access token
 * @access  Public
 */
router.post('/refresh', (0, validation_1.validateRequest)({ body: schemas_1.refreshTokenSchema }), authController_1.refresh);
/**
 * @route   GET /api/v1/auth/me
 * @desc    Get current user
 * @access  Private
 */
router.get('/me', auth_1.authenticate, authController_1.getCurrentUser);
exports.default = router;
//# sourceMappingURL=auth.js.map
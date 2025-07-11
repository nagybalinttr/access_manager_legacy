"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCurrentUser = exports.refresh = exports.logout = exports.login = exports.register = void 0;
const errorHandler_1 = require("@/middleware/errorHandler");
const jwt_1 = require("@/utils/jwt");
const userService_1 = require("@/services/userService");
/**
 * Register a new user
 * POST /api/v1/auth/register
 */
exports.register = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    const authResponse = await (0, userService_1.registerUser)(req.body);
    const response = {
        success: true,
        data: authResponse,
        message: 'User registered successfully',
    };
    res.status(201).json(response);
});
/**
 * Login user
 * POST /api/v1/auth/login
 */
exports.login = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    const authResponse = await (0, userService_1.loginUser)(req.body);
    const response = {
        success: true,
        data: authResponse,
        message: 'Login successful',
    };
    res.status(200).json(response);
});
/**
 * Logout user
 * POST /api/v1/auth/logout
 */
exports.logout = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    const { refreshToken } = req.body;
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    // Verify and decode refresh token to get the token ID
    let tokenId;
    try {
        const decoded = (0, jwt_1.verifyRefreshToken)(refreshToken);
        tokenId = decoded.tokenId;
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Invalid refresh token',
        };
        res.status(400).json(response);
        return;
    }
    await (0, userService_1.logoutUser)(req.user.id, tokenId);
    const response = {
        success: true,
        message: 'Logout successful',
    };
    res.status(200).json(response);
});
/**
 * Refresh access token
 * POST /api/v1/auth/refresh
 */
exports.refresh = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    const { refreshToken } = req.body;
    // Verify and decode refresh token
    const payload = (0, jwt_1.verifyRefreshToken)(refreshToken);
    const authResponse = await (0, userService_1.refreshAccessToken)(payload);
    const response = {
        success: true,
        data: authResponse,
        message: 'Token refreshed successfully',
    };
    res.status(200).json(response);
});
/**
 * Get current user
 * GET /api/v1/auth/me
 */
exports.getCurrentUser = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const response = {
        success: true,
        data: req.user,
    };
    res.status(200).json(response);
});
//# sourceMappingURL=authController.js.map
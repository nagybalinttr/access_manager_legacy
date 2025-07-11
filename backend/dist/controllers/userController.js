"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getStats = exports.deleteAccount = exports.changePassword = exports.updateProfile = exports.getProfile = void 0;
const errorHandler_1 = require("@/middleware/errorHandler");
const userService_1 = require("@/services/userService");
/**
 * Get user profile
 * GET /api/v1/users/profile
 */
exports.getProfile = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const user = await (0, userService_1.getUserById)(req.user.id);
    const response = {
        success: true,
        data: user,
    };
    res.status(200).json(response);
});
/**
 * Update user profile
 * PUT /api/v1/users/profile
 */
exports.updateProfile = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const updatedUser = await (0, userService_1.updateUserProfile)(req.user.id, req.body);
    const response = {
        success: true,
        data: updatedUser,
        message: 'Profile updated successfully',
    };
    res.status(200).json(response);
});
/**
 * Change user password
 * POST /api/v1/users/change-password
 */
exports.changePassword = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const { currentPassword, newPassword } = req.body;
    await (0, userService_1.changeUserPassword)(req.user.id, currentPassword, newPassword);
    const response = {
        success: true,
        message: 'Password changed successfully',
    };
    res.status(200).json(response);
});
/**
 * Delete user account
 * DELETE /api/v1/users/account
 */
exports.deleteAccount = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    await (0, userService_1.deleteUserAccount)(req.user.id);
    const response = {
        success: true,
        message: 'Account deleted successfully',
    };
    res.status(200).json(response);
});
/**
 * Get user statistics
 * GET /api/v1/users/stats
 */
exports.getStats = (0, errorHandler_1.asyncHandler)(async (req, res) => {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    const stats = await (0, userService_1.getUserStats)(req.user.id);
    const response = {
        success: true,
        data: stats,
    };
    res.status(200).json(response);
});
//# sourceMappingURL=userController.js.map
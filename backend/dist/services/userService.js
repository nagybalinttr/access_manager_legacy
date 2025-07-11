"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUser = createUser;
exports.registerUser = registerUser;
exports.loginUser = loginUser;
exports.refreshAccessToken = refreshAccessToken;
exports.logoutUser = logoutUser;
exports.getUserById = getUserById;
exports.updateUserProfile = updateUserProfile;
exports.changeUserPassword = changeUserPassword;
exports.deleteUserAccount = deleteUserAccount;
exports.verifyUserEmail = verifyUserEmail;
exports.getUserStats = getUserStats;
const database_1 = __importDefault(require("@/config/database"));
const encryption_1 = require("@/utils/encryption");
const jwt_1 = require("@/utils/jwt");
const errorHandler_1 = require("@/middleware/errorHandler");
/**
 * Create a new user
 */
async function createUser(userData) {
    // Check if user already exists
    const existingUser = await database_1.default.user.findUnique({
        where: { email: userData.email },
    });
    if (existingUser) {
        (0, errorHandler_1.throwConflictError)('User with this email already exists');
    }
    // Hash password
    const passwordHash = await (0, encryption_1.hashPassword)(userData.password);
    // Create user
    const user = await database_1.default.user.create({
        data: {
            email: userData.email,
            passwordHash,
            firstName: userData.firstName || null,
            lastName: userData.lastName || null,
        },
        select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    return user;
}
/**
 * Register a new user and return auth response
 */
async function registerUser(userData) {
    // Check if user already exists
    const existingUser = await database_1.default.user.findUnique({
        where: { email: userData.email },
    });
    if (existingUser) {
        (0, errorHandler_1.throwConflictError)('User with this email already exists');
    }
    // Hash password
    const passwordHash = await (0, encryption_1.hashPassword)(userData.password);
    // Create user
    const user = await database_1.default.user.create({
        data: {
            email: userData.email,
            passwordHash,
            firstName: userData.firstName || null,
            lastName: userData.lastName || null,
            isVerified: true, // Auto-verify for now
        },
        select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    // Generate tokens
    const accessToken = (0, jwt_1.generateAccessToken)({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    const refreshTokenId = `refresh_${user.id}_${Date.now()}`;
    const refreshToken = (0, jwt_1.generateRefreshToken)({
        userId: user.id,
        tokenId: refreshTokenId,
    });
    // Store refresh token in database
    await database_1.default.session.create({
        data: {
            userId: user.id,
            refreshToken: refreshTokenId,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        },
    });
    return {
        user: user,
        accessToken,
        refreshToken,
    };
}
/**
 * Authenticate user login
 */
async function loginUser(credentials) {
    // Find user by email
    const user = await database_1.default.user.findUnique({
        where: { email: credentials.email },
        select: {
            id: true,
            email: true,
            passwordHash: true,
            firstName: true,
            lastName: true,
            role: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    if (!user) {
        (0, errorHandler_1.throwAuthError)('Invalid email or password');
    }
    // Check password
    const isValidPassword = await (0, encryption_1.comparePassword)(credentials.password, user.passwordHash);
    if (!isValidPassword) {
        (0, errorHandler_1.throwAuthError)('Invalid email or password');
    }
    // Check if user is verified
    if (!user.isVerified) {
        (0, errorHandler_1.throwAuthError)('Please verify your email before logging in');
    }
    // Generate tokens
    const accessToken = (0, jwt_1.generateAccessToken)({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    const refreshTokenId = `refresh_${user.id}_${Date.now()}`;
    const refreshToken = (0, jwt_1.generateRefreshToken)({
        userId: user.id,
        tokenId: refreshTokenId,
    });
    // Store refresh token in database
    await database_1.default.session.create({
        data: {
            userId: user.id,
            refreshToken: refreshTokenId,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        },
    });
    // Clean up old sessions (keep only last 5)
    const userSessions = await database_1.default.session.findMany({
        where: { userId: user.id },
        orderBy: { createdAt: 'desc' },
        skip: 5,
    });
    if (userSessions.length > 0) {
        await database_1.default.session.deleteMany({
            where: {
                id: {
                    in: userSessions.map(s => s.id),
                },
            },
        });
    }
    const userResponse = {
        id: user.id,
        email: user.email,
        firstName: user.firstName || null,
        lastName: user.lastName || null,
        role: user.role,
        isVerified: user.isVerified,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
    };
    return {
        user: userResponse,
        accessToken,
        refreshToken,
    };
}
/**
 * Refresh access token
 */
async function refreshAccessToken(tokenPayload) {
    // Find session
    const session = await database_1.default.session.findFirst({
        where: {
            refreshToken: tokenPayload.tokenId,
            userId: tokenPayload.userId,
            expiresAt: {
                gt: new Date(),
            },
        },
        include: {
            user: {
                select: {
                    id: true,
                    email: true,
                    firstName: true,
                    lastName: true,
                    role: true,
                    isVerified: true,
                    createdAt: true,
                    updatedAt: true,
                },
            },
        },
    });
    if (!session) {
        (0, errorHandler_1.throwAuthError)('Invalid refresh token');
    }
    // Generate new tokens
    const accessToken = (0, jwt_1.generateAccessToken)({
        userId: session.user.id,
        email: session.user.email,
        role: session.user.role,
    });
    const newRefreshTokenId = `refresh_${session.user.id}_${Date.now()}`;
    const refreshToken = (0, jwt_1.generateRefreshToken)({
        userId: session.user.id,
        tokenId: newRefreshTokenId,
    });
    // Update session
    await database_1.default.session.update({
        where: { id: session.id },
        data: {
            refreshToken: newRefreshTokenId,
            expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
        },
    });
    return {
        user: session.user,
        accessToken,
        refreshToken,
    };
}
/**
 * Logout user (invalidate refresh token)
 */
async function logoutUser(userId, refreshTokenId) {
    await database_1.default.session.deleteMany({
        where: {
            userId,
            refreshToken: refreshTokenId,
        },
    });
}
/**
 * Get user by ID
 */
async function getUserById(id) {
    const user = await database_1.default.user.findUnique({
        where: { id },
        select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    if (!user) {
        (0, errorHandler_1.throwNotFoundError)('User not found');
    }
    return user;
}
/**
 * Update user profile
 */
async function updateUserProfile(userId, updates) {
    const user = await database_1.default.user.update({
        where: { id: userId },
        data: updates,
        select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            role: true,
            isVerified: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    return user;
}
/**
 * Change user password
 */
async function changeUserPassword(userId, currentPassword, newPassword) {
    // Get current user
    const user = await database_1.default.user.findUnique({
        where: { id: userId },
        select: {
            id: true,
            passwordHash: true,
        },
    });
    if (!user) {
        (0, errorHandler_1.throwNotFoundError)('User not found');
    }
    // Verify current password
    const isValidPassword = await (0, encryption_1.comparePassword)(currentPassword, user.passwordHash);
    if (!isValidPassword) {
        (0, errorHandler_1.throwAuthError)('Current password is incorrect');
    }
    // Hash new password
    const newPasswordHash = await (0, encryption_1.hashPassword)(newPassword);
    // Update password
    await database_1.default.user.update({
        where: { id: userId },
        data: {
            passwordHash: newPasswordHash,
        },
    });
    // Invalidate all sessions except current one
    await database_1.default.session.deleteMany({
        where: {
            userId,
        },
    });
}
/**
 * Delete user account
 */
async function deleteUserAccount(userId) {
    // This will cascade delete all related data due to Prisma schema
    await database_1.default.user.delete({
        where: { id: userId },
    });
}
/**
 * Verify user email
 */
async function verifyUserEmail(userId) {
    await database_1.default.user.update({
        where: { id: userId },
        data: {
            isVerified: true,
        },
    });
}
/**
 * Get user statistics
 */
async function getUserStats(userId) {
    const [totalCategories, totalPasswords, recentPasswords] = await Promise.all([
        database_1.default.category.count({
            where: { userId },
        }),
        database_1.default.passwordEntry.count({
            where: { userId },
        }),
        database_1.default.passwordEntry.count({
            where: {
                userId,
                createdAt: {
                    gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
                },
            },
        }),
    ]);
    return {
        totalCategories,
        totalPasswords,
        recentPasswordsCount: recentPasswords,
    };
}
//# sourceMappingURL=userService.js.map
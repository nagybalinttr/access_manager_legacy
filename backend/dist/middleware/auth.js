"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authenticate = authenticate;
exports.requireAdmin = requireAdmin;
exports.requireOwnership = requireOwnership;
exports.optionalAuth = optionalAuth;
const jwt_1 = require("@/utils/jwt");
const database_1 = __importDefault(require("@/config/database"));
/**
 * Middleware to authenticate requests using JWT tokens
 */
async function authenticate(req, res, next) {
    try {
        const authHeader = req.headers.authorization;
        const token = (0, jwt_1.extractTokenFromHeader)(authHeader);
        if (!token) {
            const response = {
                success: false,
                error: 'Access token required',
            };
            res.status(401).json(response);
            return;
        }
        const payload = (0, jwt_1.verifyAccessToken)(token);
        // Fetch user from database to ensure they still exist
        const user = await database_1.default.user.findUnique({
            where: { id: payload.userId },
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
            const response = {
                success: false,
                error: 'User not found',
            };
            res.status(401).json(response);
            return;
        }
        if (!user.isVerified) {
            const response = {
                success: false,
                error: 'Account not verified',
            };
            res.status(401).json(response);
            return;
        }
        // Add user to request object
        req.user = {
            ...user,
            passwordHash: '', // Don't expose password hash
        };
        next();
    }
    catch (error) {
        const response = {
            success: false,
            error: 'Invalid or expired token',
        };
        res.status(401).json(response);
    }
}
/**
 * Middleware to check if user has admin role
 */
function requireAdmin(req, res, next) {
    if (!req.user) {
        const response = {
            success: false,
            error: 'Authentication required',
        };
        res.status(401).json(response);
        return;
    }
    if (req.user.role !== 'ADMIN') {
        const response = {
            success: false,
            error: 'Admin access required',
        };
        res.status(403).json(response);
        return;
    }
    next();
}
/**
 * Middleware to check if user owns the resource
 */
function requireOwnership(resourceUserIdParam = 'userId') {
    return (req, res, next) => {
        if (!req.user) {
            const response = {
                success: false,
                error: 'Authentication required',
            };
            res.status(401).json(response);
            return;
        }
        const resourceUserId = req.params[resourceUserIdParam];
        if (req.user.role !== 'ADMIN' && req.user.id !== resourceUserId) {
            const response = {
                success: false,
                error: 'Access denied',
            };
            res.status(403).json(response);
            return;
        }
        next();
    };
}
/**
 * Optional authentication middleware (doesn't fail if no token)
 */
async function optionalAuth(req, _res, next) {
    try {
        const authHeader = req.headers.authorization;
        const token = (0, jwt_1.extractTokenFromHeader)(authHeader);
        if (!token) {
            next();
            return;
        }
        const payload = (0, jwt_1.verifyAccessToken)(token);
        const user = await database_1.default.user.findUnique({
            where: { id: payload.userId },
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
        if (user && user.isVerified) {
            req.user = {
                ...user,
                passwordHash: '',
            };
        }
        next();
    }
    catch (error) {
        // Continue without authentication
        next();
    }
}
//# sourceMappingURL=auth.js.map
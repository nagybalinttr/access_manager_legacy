"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppError = void 0;
exports.errorHandler = errorHandler;
exports.asyncHandler = asyncHandler;
exports.notFoundHandler = notFoundHandler;
exports.throwValidationError = throwValidationError;
exports.throwAuthError = throwAuthError;
exports.throwAuthorizationError = throwAuthorizationError;
exports.throwNotFoundError = throwNotFoundError;
exports.throwConflictError = throwConflictError;
const config_1 = require("@/config");
/**
 * Custom error class for API errors
 */
class AppError extends Error {
    constructor(message, statusCode = 500, code, details) {
        super(message);
        this.statusCode = statusCode;
        this.code = code;
        this.details = details;
        // Ensure the name of this error is the same as the class name
        this.name = this.constructor.name;
        // This clips the constructor invocation from the stack trace
        Error.captureStackTrace(this, this.constructor);
    }
}
exports.AppError = AppError;
/**
 * Error handler middleware for Express
 */
function errorHandler(err, _req, res, _next) {
    let error;
    if (err instanceof AppError) {
        error = {
            statusCode: err.statusCode,
            message: err.message,
            code: err.code,
            details: err.details,
        };
    }
    else {
        // Handle different types of errors
        if (err.name === 'ValidationError') {
            error = {
                statusCode: 400,
                message: 'Validation Error',
                code: 'VALIDATION_ERROR',
                details: err.message,
            };
        }
        else if (err.name === 'JsonWebTokenError') {
            error = {
                statusCode: 401,
                message: 'Invalid token',
                code: 'INVALID_TOKEN',
            };
        }
        else if (err.name === 'TokenExpiredError') {
            error = {
                statusCode: 401,
                message: 'Token expired',
                code: 'TOKEN_EXPIRED',
            };
        }
        else if (err.name === 'CastError') {
            error = {
                statusCode: 400,
                message: 'Invalid ID format',
                code: 'INVALID_ID',
            };
        }
        else if (err.name === 'PrismaClientKnownRequestError') {
            error = handlePrismaError(err);
        }
        else {
            error = {
                statusCode: 500,
                message: config_1.config.isDevelopment ? err.message : 'Internal server error',
                code: 'INTERNAL_ERROR',
            };
        }
    }
    // Log error in development
    if (config_1.config.isDevelopment) {
        console.error('Error:', err);
    }
    const response = {
        success: false,
        error: error.message,
        ...(config_1.config.isDevelopment && { details: error.details }),
    };
    res.status(error.statusCode).json(response);
}
/**
 * Handle Prisma-specific errors
 */
function handlePrismaError(err) {
    switch (err.code) {
        case 'P2002':
            return {
                statusCode: 409,
                message: 'Resource already exists',
                code: 'DUPLICATE_RESOURCE',
                details: err.meta?.target,
            };
        case 'P2025':
            return {
                statusCode: 404,
                message: 'Resource not found',
                code: 'RESOURCE_NOT_FOUND',
            };
        case 'P2003':
            return {
                statusCode: 400,
                message: 'Invalid reference',
                code: 'INVALID_REFERENCE',
            };
        case 'P2014':
            return {
                statusCode: 400,
                message: 'Invalid ID',
                code: 'INVALID_ID',
            };
        default:
            return {
                statusCode: 500,
                message: 'Database error',
                code: 'DATABASE_ERROR',
            };
    }
}
/**
 * Middleware to catch async errors
 */
function asyncHandler(fn) {
    return (req, res, next) => {
        Promise.resolve(fn(req, res, next)).catch(next);
    };
}
/**
 * Middleware to handle 404 errors
 */
function notFoundHandler(req, _res, next) {
    const error = new AppError(`Route ${req.originalUrl} not found`, 404, 'ROUTE_NOT_FOUND');
    next(error);
}
/**
 * Helper function to throw validation errors
 */
function throwValidationError(message, details) {
    throw new AppError(message, 400, 'VALIDATION_ERROR', details);
}
/**
 * Helper function to throw authentication errors
 */
function throwAuthError(message = 'Authentication required') {
    throw new AppError(message, 401, 'AUTH_ERROR');
}
/**
 * Helper function to throw authorization errors
 */
function throwAuthorizationError(message = 'Access denied') {
    throw new AppError(message, 403, 'AUTHORIZATION_ERROR');
}
/**
 * Helper function to throw not found errors
 */
function throwNotFoundError(message = 'Resource not found') {
    throw new AppError(message, 404, 'NOT_FOUND');
}
/**
 * Helper function to throw conflict errors
 */
function throwConflictError(message = 'Resource already exists') {
    throw new AppError(message, 409, 'CONFLICT');
}
//# sourceMappingURL=errorHandler.js.map
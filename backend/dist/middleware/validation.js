"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateRequest = validateRequest;
exports.validateFileUpload = validateFileUpload;
exports.sanitizeRequest = sanitizeRequest;
exports.validatePagination = validatePagination;
const zod_1 = require("zod");
/**
 * Middleware to validate request data using Zod schemas
 */
function validateRequest(schema) {
    return (req, res, next) => {
        try {
            const errors = [];
            // Validate body
            if (schema.body) {
                try {
                    req.body = schema.body.parse(req.body);
                }
                catch (error) {
                    if (error instanceof zod_1.ZodError) {
                        errors.push(...formatZodErrors(error, 'body'));
                    }
                }
            }
            // Validate query
            if (schema.query) {
                try {
                    req.query = schema.query.parse(req.query);
                }
                catch (error) {
                    if (error instanceof zod_1.ZodError) {
                        errors.push(...formatZodErrors(error, 'query'));
                    }
                }
            }
            // Validate params
            if (schema.params) {
                try {
                    req.params = schema.params.parse(req.params);
                }
                catch (error) {
                    if (error instanceof zod_1.ZodError) {
                        errors.push(...formatZodErrors(error, 'params'));
                    }
                }
            }
            if (errors.length > 0) {
                const response = {
                    success: false,
                    error: 'Validation failed',
                    data: { errors },
                };
                res.status(400).json(response);
                return;
            }
            next();
        }
        catch (error) {
            next(error);
        }
    };
}
/**
 * Format Zod errors into a more readable format
 */
function formatZodErrors(error, location) {
    return error.errors.map((err) => ({
        field: `${location}.${err.path.join('.')}`,
        message: err.message,
        code: err.code,
    }));
}
/**
 * Middleware to validate file uploads
 */
function validateFileUpload(options) {
    return (req, res, next) => {
        const file = req.file;
        const errors = [];
        if (options.required && !file) {
            errors.push({
                field: 'file',
                message: 'File is required',
                code: 'required',
            });
        }
        if (file) {
            // Check file size
            if (options.maxSize && file.size > options.maxSize) {
                errors.push({
                    field: 'file',
                    message: `File size must be less than ${options.maxSize} bytes`,
                    code: 'file_size_exceeded',
                });
            }
            // Check file type
            if (options.allowedTypes && !options.allowedTypes.includes(file.mimetype)) {
                errors.push({
                    field: 'file',
                    message: `File type must be one of: ${options.allowedTypes.join(', ')}`,
                    code: 'invalid_file_type',
                });
            }
        }
        if (errors.length > 0) {
            const response = {
                success: false,
                error: 'File validation failed',
                data: { errors },
            };
            res.status(400).json(response);
            return;
        }
        next();
    };
}
/**
 * Middleware to sanitize request data
 */
function sanitizeRequest(req, _res, next) {
    // Remove any dangerous properties from request body
    if (req.body) {
        req.body = sanitizeObject(req.body);
    }
    if (req.query) {
        req.query = sanitizeObject(req.query);
    }
    next();
}
/**
 * Sanitize an object by removing potentially dangerous properties
 */
function sanitizeObject(obj) {
    if (typeof obj !== 'object' || obj === null) {
        return obj;
    }
    const sanitized = {};
    const dangerousKeys = ['__proto__', 'constructor', 'prototype'];
    for (const key in obj) {
        if (obj.hasOwnProperty(key) && !dangerousKeys.includes(key)) {
            if (typeof obj[key] === 'object' && obj[key] !== null) {
                sanitized[key] = sanitizeObject(obj[key]);
            }
            else {
                sanitized[key] = obj[key];
            }
        }
    }
    return sanitized;
}
/**
 * Middleware to validate pagination parameters
 */
function validatePagination(req, res, next) {
    const { page, limit } = req.query;
    let pageNum = 1;
    let limitNum = 10;
    if (page) {
        pageNum = parseInt(page, 10);
        if (isNaN(pageNum) || pageNum < 1) {
            const response = {
                success: false,
                error: 'Invalid page number',
            };
            res.status(400).json(response);
            return;
        }
    }
    if (limit) {
        limitNum = parseInt(limit, 10);
        if (isNaN(limitNum) || limitNum < 1 || limitNum > 100) {
            const response = {
                success: false,
                error: 'Invalid limit (must be between 1 and 100)',
            };
            res.status(400).json(response);
            return;
        }
    }
    req.query.page = pageNum.toString();
    req.query.limit = limitNum.toString();
    next();
}
//# sourceMappingURL=validation.js.map
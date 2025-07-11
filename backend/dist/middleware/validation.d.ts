import { Request, Response, NextFunction } from 'express';
import { ZodSchema } from 'zod';
/**
 * Middleware to validate request data using Zod schemas
 */
export declare function validateRequest(schema: {
    body?: ZodSchema;
    query?: ZodSchema;
    params?: ZodSchema;
}): (req: Request, res: Response, next: NextFunction) => void;
/**
 * Middleware to validate file uploads
 */
export declare function validateFileUpload(options: {
    maxSize?: number;
    allowedTypes?: string[];
    required?: boolean;
}): (req: Request, res: Response, next: NextFunction) => void;
/**
 * Middleware to sanitize request data
 */
export declare function sanitizeRequest(req: Request, _res: Response, next: NextFunction): void;
/**
 * Middleware to validate pagination parameters
 */
export declare function validatePagination(req: Request, res: Response, next: NextFunction): void;
//# sourceMappingURL=validation.d.ts.map
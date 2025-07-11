import { Request, Response, NextFunction } from 'express';
/**
 * Custom error class for API errors
 */
export declare class AppError extends Error {
    readonly statusCode: number;
    readonly code?: string | undefined;
    readonly details?: any;
    constructor(message: string, statusCode?: number, code?: string, details?: any);
}
/**
 * Error handler middleware for Express
 */
export declare function errorHandler(err: Error | AppError, _req: Request, res: Response, _next: NextFunction): void;
/**
 * Middleware to catch async errors
 */
export declare function asyncHandler<T extends Request = Request>(fn: (req: T, res: Response, next: NextFunction) => Promise<any>): (req: T, res: Response, next: NextFunction) => void;
/**
 * Middleware to handle 404 errors
 */
export declare function notFoundHandler(req: Request, _res: Response, next: NextFunction): void;
/**
 * Helper function to throw validation errors
 */
export declare function throwValidationError(message: string, details?: any): never;
/**
 * Helper function to throw authentication errors
 */
export declare function throwAuthError(message?: string): never;
/**
 * Helper function to throw authorization errors
 */
export declare function throwAuthorizationError(message?: string): never;
/**
 * Helper function to throw not found errors
 */
export declare function throwNotFoundError(message?: string): never;
/**
 * Helper function to throw conflict errors
 */
export declare function throwConflictError(message?: string): never;
//# sourceMappingURL=errorHandler.d.ts.map
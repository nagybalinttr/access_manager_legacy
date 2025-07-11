import { Request, Response, NextFunction } from 'express';
import { ApiResponse, ApiError } from '@/types';
import { config } from '@/config';

/**
 * Custom error class for API errors
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly code?: string | undefined;
  public readonly details?: any;

  constructor(message: string, statusCode: number = 500, code?: string, details?: any) {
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

/**
 * Error handler middleware for Express
 */
export function errorHandler(
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction
): void {
  let error: ApiError;

  if (err instanceof AppError) {
    error = {
      statusCode: err.statusCode,
      message: err.message,
      code: err.code,
      details: err.details,
    };
  } else {
    // Handle different types of errors
    if (err.name === 'ValidationError') {
      error = {
        statusCode: 400,
        message: 'Validation Error',
        code: 'VALIDATION_ERROR',
        details: err.message,
      };
    } else if (err.name === 'JsonWebTokenError') {
      error = {
        statusCode: 401,
        message: 'Invalid token',
        code: 'INVALID_TOKEN',
      };
    } else if (err.name === 'TokenExpiredError') {
      error = {
        statusCode: 401,
        message: 'Token expired',
        code: 'TOKEN_EXPIRED',
      };
    } else if (err.name === 'CastError') {
      error = {
        statusCode: 400,
        message: 'Invalid ID format',
        code: 'INVALID_ID',
      };
    } else if (err.name === 'PrismaClientKnownRequestError') {
      error = handlePrismaError(err as any);
    } else {
      error = {
        statusCode: 500,
        message: config.isDevelopment ? err.message : 'Internal server error',
        code: 'INTERNAL_ERROR',
      };
    }
  }

  // Log error in development
  if (config.isDevelopment) {
    console.error('Error:', err);
  }

  const response: ApiResponse = {
    success: false,
    error: error.message,
    ...(config.isDevelopment && { details: error.details }),
  };

  res.status(error.statusCode).json(response);
}

/**
 * Handle Prisma-specific errors
 */
function handlePrismaError(err: any): ApiError {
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
export function asyncHandler<T extends Request = Request>(
  fn: (req: T, res: Response, next: NextFunction) => Promise<any>
) {
  return (req: T, res: Response, next: NextFunction): void => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}

/**
 * Middleware to handle 404 errors
 */
export function notFoundHandler(req: Request, _res: Response, next: NextFunction): void {
  const error = new AppError(`Route ${req.originalUrl} not found`, 404, 'ROUTE_NOT_FOUND');
  next(error);
}

/**
 * Helper function to throw validation errors
 */
export function throwValidationError(message: string, details?: any): never {
  throw new AppError(message, 400, 'VALIDATION_ERROR', details);
}

/**
 * Helper function to throw authentication errors
 */
export function throwAuthError(message: string = 'Authentication required'): never {
  throw new AppError(message, 401, 'AUTH_ERROR');
}

/**
 * Helper function to throw authorization errors
 */
export function throwAuthorizationError(message: string = 'Access denied'): never {
  throw new AppError(message, 403, 'AUTHORIZATION_ERROR');
}

/**
 * Helper function to throw not found errors
 */
export function throwNotFoundError(message: string = 'Resource not found'): never {
  throw new AppError(message, 404, 'NOT_FOUND');
}

/**
 * Helper function to throw conflict errors
 */
export function throwConflictError(message: string = 'Resource already exists'): never {
  throw new AppError(message, 409, 'CONFLICT');
} 
import { Response, NextFunction } from 'express';
import { AuthRequest, ApiResponse } from '@/types';
import { verifyAccessToken, extractTokenFromHeader } from '@/utils/jwt';
import prisma from '@/config/database';

/**
 * Middleware to authenticate requests using JWT tokens
 */
export async function authenticate(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      const response: ApiResponse = {
        success: false,
        error: 'Access token required',
      };
      res.status(401).json(response);
      return;
    }

    const payload = verifyAccessToken(token);
    
    // Fetch user from database to ensure they still exist
    const user = await prisma.user.findUnique({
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
      const response: ApiResponse = {
        success: false,
        error: 'User not found',
      };
      res.status(401).json(response);
      return;
    }

    if (!user.isVerified) {
      const response: ApiResponse = {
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
    } as any;

    next();
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: 'Invalid or expired token',
    };
    res.status(401).json(response);
  }
}

/**
 * Middleware to check if user has admin role
 */
export function requireAdmin(req: AuthRequest, res: Response, next: NextFunction): void {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  if (req.user.role !== 'ADMIN') {
    const response: ApiResponse = {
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
export function requireOwnership(resourceUserIdParam: string = 'userId') {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      const response: ApiResponse = {
        success: false,
        error: 'Authentication required',
      };
      res.status(401).json(response);
      return;
    }

    const resourceUserId = req.params[resourceUserIdParam];
    
    if (req.user.role !== 'ADMIN' && req.user.id !== resourceUserId) {
      const response: ApiResponse = {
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
export async function optionalAuth(req: AuthRequest, _res: Response, next: NextFunction): Promise<void> {
  try {
    const authHeader = req.headers.authorization;
    const token = extractTokenFromHeader(authHeader);

    if (!token) {
      next();
      return;
    }

    const payload = verifyAccessToken(token);
    
    const user = await prisma.user.findUnique({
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
      } as any;
    }

    next();
  } catch (error) {
    // Continue without authentication
    next();
  }
} 
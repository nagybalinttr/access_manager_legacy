import { Response } from 'express';
import { AuthRequest, ApiResponse } from '@/types';
import { asyncHandler } from '@/middleware/errorHandler';
import { verifyRefreshToken } from '@/utils/jwt';
import {
  registerUser,
  loginUser,
  logoutUser,
  refreshAccessToken,
} from '@/services/userService';

/**
 * Register a new user
 * POST /api/v1/auth/register
 */
export const register = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const authResponse = await registerUser(req.body);

  const response: ApiResponse = {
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
export const login = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const authResponse = await loginUser(req.body);

  const response: ApiResponse = {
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
export const logout = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const { refreshToken } = req.body;
  
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  // Verify and decode refresh token to get the token ID
  let tokenId: string;
  try {
    const decoded = verifyRefreshToken(refreshToken);
    tokenId = decoded.tokenId;
  } catch (error) {
    const response: ApiResponse = {
      success: false,
      error: 'Invalid refresh token',
    };
    res.status(400).json(response);
    return;
  }

  await logoutUser(req.user.id, tokenId);

  const response: ApiResponse = {
    success: true,
    message: 'Logout successful',
  };

  res.status(200).json(response);
});

/**
 * Refresh access token
 * POST /api/v1/auth/refresh
 */
export const refresh = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  const { refreshToken } = req.body;

  // Verify and decode refresh token
  const payload = verifyRefreshToken(refreshToken);
  
  const authResponse = await refreshAccessToken(payload);

  const response: ApiResponse = {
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
export const getCurrentUser = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const response: ApiResponse = {
    success: true,
    data: req.user,
  };

  res.status(200).json(response);
}); 
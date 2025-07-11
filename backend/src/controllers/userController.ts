import { Response } from 'express';
import { AuthRequest, ApiResponse } from '@/types';
import { asyncHandler } from '@/middleware/errorHandler';
import {
  getUserById,
  updateUserProfile,
  changeUserPassword,
  deleteUserAccount,
  getUserStats,
} from '@/services/userService';

/**
 * Get user profile
 * GET /api/v1/users/profile
 */
export const getProfile = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const user = await getUserById(req.user.id);

  const response: ApiResponse = {
    success: true,
    data: user,
  };

  res.status(200).json(response);
});

/**
 * Update user profile
 * PUT /api/v1/users/profile
 */
export const updateProfile = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const updatedUser = await updateUserProfile(req.user.id, req.body);

  const response: ApiResponse = {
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
export const changePassword = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { currentPassword, newPassword } = req.body;

  await changeUserPassword(req.user.id, currentPassword, newPassword);

  const response: ApiResponse = {
    success: true,
    message: 'Password changed successfully',
  };

  res.status(200).json(response);
});

/**
 * Delete user account
 * DELETE /api/v1/users/account
 */
export const deleteAccount = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  await deleteUserAccount(req.user.id);

  const response: ApiResponse = {
    success: true,
    message: 'Account deleted successfully',
  };

  res.status(200).json(response);
});

/**
 * Get user statistics
 * GET /api/v1/users/stats
 */
export const getStats = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const stats = await getUserStats(req.user.id);

  const response: ApiResponse = {
    success: true,
    data: stats,
  };

  res.status(200).json(response);
}); 
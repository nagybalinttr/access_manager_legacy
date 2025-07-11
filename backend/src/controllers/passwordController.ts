import { Response } from 'express';
import { AuthRequest, ApiResponse } from '@/types';
import { asyncHandler } from '@/middleware/errorHandler';
import {
  createPasswordEntry,
  getPasswordEntries,
  getPasswordEntryById,
  updatePasswordEntry,
  deletePasswordEntry,
  updateLastAccessed,
  getPasswordsByCategory as getPasswordsByCategoryService,
  searchPasswords,
} from '@/services/passwordService';

/**
 * Create a new password entry
 * POST /api/v1/passwords
 */
export const createPassword = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const passwordEntry = await createPasswordEntry(req.user.id, req.body);

  const response: ApiResponse = {
    success: true,
    data: passwordEntry,
    message: 'Password entry created successfully',
  };

  res.status(201).json(response);
});

/**
 * Get all password entries for the authenticated user
 * GET /api/v1/passwords
 */
export const getPasswords = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { page = 1, limit = 10, search, categoryId, includeCategory } = req.query;
  
  const queryOptions = {
    page: parseInt(page as string, 10),
    limit: parseInt(limit as string, 10),
    search: search as string,
    categoryId: categoryId as string,
    includeCategory: includeCategory === 'true',
  };

  const result = await getPasswordEntries(req.user.id, queryOptions);

  res.status(200).json(result);
});

/**
 * Get a specific password entry by ID
 * GET /api/v1/passwords/:id
 */
export const getPasswordById = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { id } = req.params;
  const { decrypt = 'false' } = req.query;

  if (!id) {
    const response: ApiResponse = {
      success: false,
      error: 'Password entry ID is required',
    };
    res.status(400).json(response);
    return;
  }

  const passwordEntry = await getPasswordEntryById(
    id, 
    req.user.id, 
    decrypt === 'true'
  );

  // Update last accessed timestamp
  await updateLastAccessed(id, req.user.id);

  const response: ApiResponse = {
    success: true,
    data: passwordEntry,
  };

  res.status(200).json(response);
});

/**
 * Update a password entry
 * PUT /api/v1/passwords/:id
 */
export const updatePassword = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { id } = req.params;
  
  if (!id) {
    const response: ApiResponse = {
      success: false,
      error: 'Password entry ID is required',
    };
    res.status(400).json(response);
    return;
  }
  
  const passwordEntry = await updatePasswordEntry(id, req.user.id, req.body);

  const response: ApiResponse = {
    success: true,
    data: passwordEntry,
    message: 'Password entry updated successfully',
  };

  res.status(200).json(response);
});

/**
 * Delete a password entry
 * DELETE /api/v1/passwords/:id
 */
export const deletePassword = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { id } = req.params;
  
  if (!id) {
    const response: ApiResponse = {
      success: false,
      error: 'Password entry ID is required',
    };
    res.status(400).json(response);
    return;
  }
  
  await deletePasswordEntry(id, req.user.id);

  const response: ApiResponse = {
    success: true,
    message: 'Password entry deleted successfully',
  };

  res.status(200).json(response);
});

/**
 * Get passwords by category
 * GET /api/v1/passwords/category/:categoryId
 */
export const getPasswordsByCategory = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { categoryId } = req.params;
  const { page = 1, limit = 10 } = req.query;
  
  if (!categoryId) {
    const response: ApiResponse = {
      success: false,
      error: 'Category ID is required',
    };
    res.status(400).json(response);
    return;
  }
  
  const queryOptions = {
    page: parseInt(page as string, 10),
    limit: parseInt(limit as string, 10),
  };

  const result = await getPasswordsByCategoryService(categoryId, req.user.id, queryOptions);

  res.status(200).json(result);
});

/**
 * Search passwords
 * GET /api/v1/passwords/search
 */
export const searchPasswordEntries = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { q: query, page = 1, limit = 10 } = req.query;
  
  if (!query || typeof query !== 'string') {
    const response: ApiResponse = {
      success: false,
      error: 'Search query is required',
    };
    res.status(400).json(response);
    return;
  }

  const queryOptions = {
    page: parseInt(page as string, 10),
    limit: parseInt(limit as string, 10),
  };

  const result = await searchPasswords(query, req.user.id, queryOptions);

  res.status(200).json(result);
}); 
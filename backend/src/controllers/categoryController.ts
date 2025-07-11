import { Response } from 'express';
import { AuthRequest, ApiResponse } from '@/types';
import { asyncHandler } from '@/middleware/errorHandler';
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
  getCategoryStats,
} from '@/services/categoryService';

/**
 * Create a new category
 * POST /api/v1/categories
 */
export const createNewCategory = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const category = await createCategory(req.user.id, req.body);

  const response: ApiResponse = {
    success: true,
    data: category,
    message: 'Category created successfully',
  };

  res.status(201).json(response);
});

/**
 * Get all categories for the authenticated user
 * GET /api/v1/categories
 */
export const getUserCategories = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { page = 1, limit = 50, search, includeEntries } = req.query;
  
  const queryOptions = {
    page: parseInt(page as string, 10),
    limit: parseInt(limit as string, 10),
    search: search as string,
    includeEntries: includeEntries === 'true',
  };

  const result = await getCategories(req.user.id, queryOptions);

  res.status(200).json(result);
});

/**
 * Get a specific category by ID
 * GET /api/v1/categories/:id
 */
export const getCategoryDetails = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
  if (!req.user) {
    const response: ApiResponse = {
      success: false,
      error: 'Authentication required',
    };
    res.status(401).json(response);
    return;
  }

  const { id } = req.params;
  const { includeEntries = 'false' } = req.query;

  if (!id) {
    const response: ApiResponse = {
      success: false,
      error: 'Category ID is required',
    };
    res.status(400).json(response);
    return;
  }

  const category = await getCategoryById(
    id, 
    req.user.id, 
    includeEntries === 'true'
  );

  const response: ApiResponse = {
    success: true,
    data: category,
  };

  res.status(200).json(response);
});

/**
 * Update a category
 * PUT /api/v1/categories/:id
 */
export const updateCategoryDetails = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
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
      error: 'Category ID is required',
    };
    res.status(400).json(response);
    return;
  }
  
  const category = await updateCategory(id, req.user.id, req.body);

  const response: ApiResponse = {
    success: true,
    data: category,
    message: 'Category updated successfully',
  };

  res.status(200).json(response);
});

/**
 * Delete a category
 * DELETE /api/v1/categories/:id
 */
export const deleteCategoryById = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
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
      error: 'Category ID is required',
    };
    res.status(400).json(response);
    return;
  }
  
  await deleteCategory(id, req.user.id);

  const response: ApiResponse = {
    success: true,
    message: 'Category deleted successfully',
  };

  res.status(200).json(response);
});

/**
 * Get category statistics
 * GET /api/v1/categories/:id/stats
 */
export const getCategoryStatistics = asyncHandler(async (req: AuthRequest, res: Response): Promise<void> => {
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
      error: 'Category ID is required',
    };
    res.status(400).json(response);
    return;
  }

  const stats = await getCategoryStats(id, req.user.id);

  const response: ApiResponse = {
    success: true,
    data: stats,
  };

  res.status(200).json(response);
}); 
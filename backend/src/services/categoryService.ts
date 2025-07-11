import prisma from '@/config/database';
import { throwNotFoundError } from '@/middleware/errorHandler';
import {
  Category,
  CategoryWithEntries,
  CreateCategoryRequest,
  UpdateCategoryRequest,
  CategoryQueryOptions,
  PaginatedResponse
} from '@/types';

/**
 * Create a new category
 */
export async function createCategory(
  userId: string, 
  data: CreateCategoryRequest
): Promise<Category> {
  // Check if category with same name already exists for this user
  const existingCategory = await prisma.category.findFirst({
    where: { 
      userId, 
      name: data.name 
    },
  });

  if (existingCategory) {
    throw new Error('Category with this name already exists');
  }

  const category = await prisma.category.create({
    data: {
      userId,
      name: data.name,
      color: data.color || '#3B82F6',
      icon: data.icon || null,
    },
    select: {
      id: true,
      userId: true,
      name: true,
      color: true,
      icon: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return category as Category;
}

/**
 * Get paginated categories for a user
 */
export async function getCategories(
  userId: string, 
  options: CategoryQueryOptions
): Promise<PaginatedResponse<CategoryWithEntries>> {
  const { page = 1, limit = 50, search, includeEntries = false } = options;
  const skip = (page - 1) * limit;

  // Build where clause
  const where: any = {
    userId,
    ...(search && {
      name: { contains: search, mode: 'insensitive' },
    }),
  };

  // Get total count
  const total = await prisma.category.count({ where });

  // Get categories
  const categories = await prisma.category.findMany({
    where,
    skip,
    take: limit,
    orderBy: { name: 'asc' },
    select: {
      id: true,
      userId: true,
      name: true,
      color: true,
      icon: true,
      createdAt: true,
      updatedAt: true,
      ...(includeEntries && {
        passwordEntries: {
          select: {
            id: true,
            title: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
          },
          orderBy: { updatedAt: 'desc' },
        },
      }),
      _count: {
        select: {
          passwordEntries: true,
        },
      },
    },
  });

  const totalPages = Math.ceil(total / limit);

  return {
    data: categories as CategoryWithEntries[],
    pagination: {
      page,
      limit,
      total,
      totalPages,
      hasNextPage: page < totalPages,
      hasPreviousPage: page > 1,
    },
  };
}

/**
 * Get a single category by ID
 */
export async function getCategoryById(
  id: string, 
  userId: string, 
  includeEntries: boolean = false
): Promise<CategoryWithEntries> {
  const category = await prisma.category.findFirst({
    where: { id, userId },
    select: {
      id: true,
      userId: true,
      name: true,
      color: true,
      icon: true,
      createdAt: true,
      updatedAt: true,
      ...(includeEntries && {
        passwordEntries: {
          select: {
            id: true,
            title: true,
            notes: true,
            createdAt: true,
            updatedAt: true,
            lastAccessed: true,
          },
          orderBy: { updatedAt: 'desc' },
        },
      }),
      _count: {
        select: {
          passwordEntries: true,
        },
      },
    },
  });

  if (!category) {
    throwNotFoundError('Category not found');
  }

  return category as CategoryWithEntries;
}

/**
 * Update a category
 */
export async function updateCategory(
  id: string, 
  userId: string, 
  data: UpdateCategoryRequest
): Promise<Category> {
  // Verify ownership
  const existingCategory = await prisma.category.findFirst({
    where: { id, userId },
    select: { id: true, name: true },
  });

  if (!existingCategory) {
    throwNotFoundError('Category not found');
  }

  // Check if new name conflicts with existing categories (if name is being changed)
  if (data.name && data.name !== existingCategory.name) {
    const nameConflict = await prisma.category.findFirst({
      where: { 
        userId, 
        name: data.name,
        id: { not: id },
      },
    });

    if (nameConflict) {
      throw new Error('Category with this name already exists');
    }
  }

  // Prepare update data
  const updateData: any = {};
  if (data.name !== undefined) updateData.name = data.name;
  if (data.color !== undefined) updateData.color = data.color;
  if (data.icon !== undefined) updateData.icon = data.icon;

  const updatedCategory = await prisma.category.update({
    where: { id },
    data: updateData,
    select: {
      id: true,
      userId: true,
      name: true,
      color: true,
      icon: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return updatedCategory as Category;
}

/**
 * Delete a category
 */
export async function deleteCategory(id: string, userId: string): Promise<void> {
  const category = await prisma.category.findFirst({
    where: { id, userId },
    select: { 
      id: true,
      _count: {
        select: {
          passwordEntries: true,
        },
      },
    },
  });

  if (!category) {
    throwNotFoundError('Category not found');
  }

  // Check if category has password entries
  if (category._count.passwordEntries > 0) {
    // Instead of preventing deletion, we'll set categoryId to null for related passwords
    // This preserves the passwords but removes the category association
    await prisma.passwordEntry.updateMany({
      where: { categoryId: id },
      data: { categoryId: null },
    });
  }

  await prisma.category.delete({
    where: { id },
  });
}

/**
 * Get category statistics
 */
export async function getCategoryStats(id: string, userId: string): Promise<{
  passwordCount: number;
  lastPasswordAdded: Date | null;
  oldestPassword: Date | null;
  recentlyAccessedCount: number;
}> {
  // Verify category ownership
  const category = await prisma.category.findFirst({
    where: { id, userId },
    select: { id: true },
  });

  if (!category) {
    throwNotFoundError('Category not found');
  }

  const [
    passwordCount,
    lastPassword,
    oldestPassword,
    recentlyAccessed
  ] = await Promise.all([
    // Total password count
    prisma.passwordEntry.count({
      where: { categoryId: id },
    }),
    
    // Last password added
    prisma.passwordEntry.findFirst({
      where: { categoryId: id },
      orderBy: { createdAt: 'desc' },
      select: { createdAt: true },
    }),
    
    // Oldest password
    prisma.passwordEntry.findFirst({
      where: { categoryId: id },
      orderBy: { createdAt: 'asc' },
      select: { createdAt: true },
    }),
    
    // Recently accessed passwords (last 30 days)
    prisma.passwordEntry.count({
      where: {
        categoryId: id,
        lastAccessed: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000),
        },
      },
    }),
  ]);

  return {
    passwordCount,
    lastPasswordAdded: lastPassword?.createdAt || null,
    oldestPassword: oldestPassword?.createdAt || null,
    recentlyAccessedCount: recentlyAccessed,
  };
}

/**
 * Get all categories for a user (simple list without pagination)
 */
export async function getAllUserCategories(userId: string): Promise<Category[]> {
  const categories = await prisma.category.findMany({
    where: { userId },
    orderBy: { name: 'asc' },
    select: {
      id: true,
      userId: true,
      name: true,
      color: true,
      icon: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return categories as Category[];
}

/**
 * Get category usage statistics for a user
 */
export async function getUserCategoryStats(userId: string): Promise<{
  totalCategories: number;
  categoriesWithPasswords: number;
  emptyCategories: number;
  averagePasswordsPerCategory: number;
}> {
  const categories = await prisma.category.findMany({
    where: { userId },
    select: {
      id: true,
      _count: {
        select: {
          passwordEntries: true,
        },
      },
    },
  });

  const totalCategories = categories.length;
  const categoriesWithPasswords = categories.filter(cat => cat._count.passwordEntries > 0).length;
  const emptyCategories = totalCategories - categoriesWithPasswords;
  const totalPasswords = categories.reduce((sum, cat) => sum + cat._count.passwordEntries, 0);
  const averagePasswordsPerCategory = totalCategories > 0 ? totalPasswords / totalCategories : 0;

  return {
    totalCategories,
    categoriesWithPasswords,
    emptyCategories,
    averagePasswordsPerCategory: Math.round(averagePasswordsPerCategory * 100) / 100,
  };
} 
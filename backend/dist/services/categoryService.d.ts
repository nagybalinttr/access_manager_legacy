import { Category, CategoryWithEntries, CreateCategoryRequest, UpdateCategoryRequest, CategoryQueryOptions, PaginatedResponse } from '@/types';
/**
 * Create a new category
 */
export declare function createCategory(userId: string, data: CreateCategoryRequest): Promise<Category>;
/**
 * Get paginated categories for a user
 */
export declare function getCategories(userId: string, options: CategoryQueryOptions): Promise<PaginatedResponse<CategoryWithEntries>>;
/**
 * Get a single category by ID
 */
export declare function getCategoryById(id: string, userId: string, includeEntries?: boolean): Promise<CategoryWithEntries>;
/**
 * Update a category
 */
export declare function updateCategory(id: string, userId: string, data: UpdateCategoryRequest): Promise<Category>;
/**
 * Delete a category
 */
export declare function deleteCategory(id: string, userId: string): Promise<void>;
/**
 * Get category statistics
 */
export declare function getCategoryStats(id: string, userId: string): Promise<{
    passwordCount: number;
    lastPasswordAdded: Date | null;
    oldestPassword: Date | null;
    recentlyAccessedCount: number;
}>;
/**
 * Get all categories for a user (simple list without pagination)
 */
export declare function getAllUserCategories(userId: string): Promise<Category[]>;
/**
 * Get category usage statistics for a user
 */
export declare function getUserCategoryStats(userId: string): Promise<{
    totalCategories: number;
    categoriesWithPasswords: number;
    emptyCategories: number;
    averagePasswordsPerCategory: number;
}>;
//# sourceMappingURL=categoryService.d.ts.map
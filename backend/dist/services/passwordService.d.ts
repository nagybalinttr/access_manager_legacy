import { PasswordEntry, PasswordEntryWithCategory, CreatePasswordEntryRequest, UpdatePasswordEntryRequest, PasswordEntryQueryOptions, PaginatedResponse } from '@/types';
/**
 * Create a new password entry
 */
export declare function createPasswordEntry(userId: string, data: CreatePasswordEntryRequest): Promise<PasswordEntry>;
/**
 * Get paginated password entries for a user
 */
export declare function getPasswordEntries(userId: string, options: PasswordEntryQueryOptions): Promise<PaginatedResponse<PasswordEntryWithCategory>>;
/**
 * Get a single password entry by ID
 */
export declare function getPasswordEntryById(id: string, userId: string, decrypt?: boolean): Promise<PasswordEntryWithCategory>;
/**
 * Update a password entry
 */
export declare function updatePasswordEntry(id: string, userId: string, data: UpdatePasswordEntryRequest): Promise<PasswordEntry>;
/**
 * Delete a password entry
 */
export declare function deletePasswordEntry(id: string, userId: string): Promise<void>;
/**
 * Update last accessed timestamp
 */
export declare function updateLastAccessed(id: string, userId: string): Promise<void>;
/**
 * Get passwords by category
 */
export declare function getPasswordsByCategory(categoryId: string, userId: string, options: {
    page: number;
    limit: number;
}): Promise<PaginatedResponse<PasswordEntry>>;
/**
 * Search passwords by title and notes
 */
export declare function searchPasswords(query: string, userId: string, options: {
    page: number;
    limit: number;
}): Promise<PaginatedResponse<PasswordEntryWithCategory>>;
//# sourceMappingURL=passwordService.d.ts.map
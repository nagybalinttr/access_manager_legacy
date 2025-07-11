import { UserResponse, CreateUserRequest, LoginRequest, AuthResponse, RefreshTokenPayload } from '@/types';
/**
 * Create a new user
 */
export declare function createUser(userData: CreateUserRequest): Promise<UserResponse>;
/**
 * Register a new user and return auth response
 */
export declare function registerUser(userData: CreateUserRequest): Promise<AuthResponse>;
/**
 * Authenticate user login
 */
export declare function loginUser(credentials: LoginRequest): Promise<AuthResponse>;
/**
 * Refresh access token
 */
export declare function refreshAccessToken(tokenPayload: RefreshTokenPayload): Promise<AuthResponse>;
/**
 * Logout user (invalidate refresh token)
 */
export declare function logoutUser(userId: string, refreshTokenId: string): Promise<void>;
/**
 * Get user by ID
 */
export declare function getUserById(id: string): Promise<UserResponse>;
/**
 * Update user profile
 */
export declare function updateUserProfile(userId: string, updates: {
    firstName?: string;
    lastName?: string;
}): Promise<UserResponse>;
/**
 * Change user password
 */
export declare function changeUserPassword(userId: string, currentPassword: string, newPassword: string): Promise<void>;
/**
 * Delete user account
 */
export declare function deleteUserAccount(userId: string): Promise<void>;
/**
 * Verify user email
 */
export declare function verifyUserEmail(userId: string): Promise<void>;
/**
 * Get user statistics
 */
export declare function getUserStats(userId: string): Promise<{
    totalCategories: number;
    totalPasswords: number;
    recentPasswordsCount: number;
}>;
//# sourceMappingURL=userService.d.ts.map
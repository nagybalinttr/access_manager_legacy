import { Request } from 'express';
import { User as PrismaUser, Category as PrismaCategory, PasswordEntry as PrismaPasswordEntry } from '@prisma/client';
export interface User extends PrismaUser {
}
export interface UserWithRelations extends User {
    categories: Category[];
    passwordEntries: PasswordEntry[];
}
export interface CreateUserRequest {
    email: string;
    password: string;
    firstName?: string;
    lastName?: string;
}
export interface LoginRequest {
    email: string;
    password: string;
}
export interface UserResponse {
    id: string;
    email: string;
    firstName?: string | null;
    lastName?: string | null;
    role: string;
    isVerified: boolean;
    createdAt: Date;
    updatedAt: Date;
}
export interface Category extends PrismaCategory {
}
export interface CategoryWithEntries extends Category {
    passwordEntries?: PasswordEntry[];
    _count?: {
        passwordEntries: number;
    };
}
export interface CreateCategoryRequest {
    name: string;
    color?: string;
    icon?: string;
}
export interface UpdateCategoryRequest {
    name?: string;
    color?: string;
    icon?: string;
}
export interface PasswordEntry extends PrismaPasswordEntry {
}
export interface PasswordEntryWithCategory extends PasswordEntry {
    category?: Category;
    decryptedData?: DecryptedPasswordData;
}
export interface DecryptedPasswordData {
    fields: PasswordField[];
}
export interface PasswordField {
    id: string;
    name: string;
    value: string;
    type: 'text' | 'password' | 'email' | 'url' | 'textarea';
    isPassword?: boolean;
}
export interface CreatePasswordEntryRequest {
    title: string;
    categoryId?: string;
    fields: Omit<PasswordField, 'id'>[];
    notes?: string;
}
export interface UpdatePasswordEntryRequest {
    title?: string;
    categoryId?: string;
    fields?: Omit<PasswordField, 'id'>[];
    notes?: string;
}
export interface AuthRequest extends Request {
    user?: User;
}
export interface JwtPayload {
    userId: string;
    email: string;
    role: string;
    iat?: number;
    exp?: number;
}
export interface RefreshTokenPayload {
    userId: string;
    tokenId: string;
    iat?: number;
    exp?: number;
}
export interface AuthResponse {
    user: UserResponse;
    accessToken: string;
    refreshToken: string;
}
export interface ApiResponse<T = any> {
    success: boolean;
    data?: T;
    message?: string;
    error?: string;
}
export interface PaginatedResponse<T = any> {
    data: T[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNextPage: boolean;
        hasPreviousPage: boolean;
    };
}
export interface ApiError {
    statusCode: number;
    message: string;
    code?: string | undefined;
    details?: any;
}
export interface ValidationError {
    field: string;
    message: string;
    code?: string;
}
export type Omit<T, K extends keyof T> = Pick<T, Exclude<keyof T, K>>;
export type Optional<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
export interface QueryOptions {
    page?: number;
    limit?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: 'asc' | 'desc';
}
export interface CategoryQueryOptions extends QueryOptions {
    includeEntries?: boolean;
}
export interface PasswordEntryQueryOptions extends QueryOptions {
    categoryId?: string;
    includeCategory?: boolean;
}
export interface PasswordGenerationOptions {
    length: number;
    includeUppercase: boolean;
    includeLowercase: boolean;
    includeNumbers: boolean;
    includeSymbols: boolean;
    excludeSimilar: boolean;
    excludeAmbiguous: boolean;
}
export interface Session {
    id: string;
    userId: string;
    refreshToken: string;
    expiresAt: Date;
    createdAt: Date;
}
//# sourceMappingURL=index.d.ts.map
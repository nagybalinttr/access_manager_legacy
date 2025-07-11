"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.schemas = exports.validateUrl = exports.validateId = exports.validatePassword = exports.validateEmail = exports.envSchema = exports.fileUploadSchema = exports.passwordIdParamsSchema = exports.categoryIdParamsSchema = exports.userIdParamsSchema = exports.urlSchema = exports.dateStringSchema = exports.booleanStringSchema = exports.baseQuerySchema = exports.sortQuerySchema = exports.searchQuerySchema = exports.paginationQuerySchema = exports.refreshTokenSchema = exports.passwordGenerationSchema = exports.passwordEntryQuerySchema = exports.passwordEntryParamsSchema = exports.updatePasswordEntrySchema = exports.createPasswordEntrySchema = exports.passwordFieldSchema = exports.categoryQuerySchema = exports.categoryParamsSchema = exports.updateCategorySchema = exports.createCategorySchema = exports.resetPasswordSchema = exports.forgotPasswordSchema = exports.changePasswordSchema = exports.updateUserSchema = exports.loginSchema = exports.registerSchema = exports.passwordSchema = exports.emailSchema = exports.idSchema = void 0;
const zod_1 = require("zod");
// Common schemas
exports.idSchema = zod_1.z.string().cuid();
exports.emailSchema = zod_1.z.string().email();
exports.passwordSchema = zod_1.z.string().min(8).max(128);
// User schemas
exports.registerSchema = zod_1.z.object({
    email: exports.emailSchema,
    password: exports.passwordSchema,
    firstName: zod_1.z.string().min(1).max(50).optional(),
    lastName: zod_1.z.string().min(1).max(50).optional(),
});
exports.loginSchema = zod_1.z.object({
    email: exports.emailSchema,
    password: zod_1.z.string().min(1),
});
exports.updateUserSchema = zod_1.z.object({
    firstName: zod_1.z.string().min(1).max(50).optional(),
    lastName: zod_1.z.string().min(1).max(50).optional(),
});
exports.changePasswordSchema = zod_1.z.object({
    currentPassword: zod_1.z.string().min(1),
    newPassword: exports.passwordSchema,
});
exports.forgotPasswordSchema = zod_1.z.object({
    email: exports.emailSchema,
});
exports.resetPasswordSchema = zod_1.z.object({
    token: zod_1.z.string().min(1),
    newPassword: exports.passwordSchema,
});
// Category schemas
exports.createCategorySchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(150),
    color: zod_1.z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
    icon: zod_1.z.string().max(50).optional(),
});
exports.updateCategorySchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(150).optional(),
    color: zod_1.z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
    icon: zod_1.z.string().max(50).optional(),
});
exports.categoryParamsSchema = zod_1.z.object({
    id: exports.idSchema,
});
exports.categoryQuerySchema = zod_1.z.object({
    page: zod_1.z.string().regex(/^\d+$/).optional(),
    limit: zod_1.z.string().regex(/^\d+$/).optional(),
    search: zod_1.z.string().optional(),
    includeEntries: zod_1.z.enum(['true', 'false']).optional(),
});
// Password Field schemas
exports.passwordFieldSchema = zod_1.z.object({
    name: zod_1.z.string().min(1).max(100),
    value: zod_1.z.string().min(0).max(1000),
    type: zod_1.z.enum(['text', 'password', 'email', 'url', 'textarea']),
    isPassword: zod_1.z.boolean().optional(),
});
// Password Entry schemas
exports.createPasswordEntrySchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(255),
    categoryId: exports.idSchema.optional(),
    fields: zod_1.z.array(exports.passwordFieldSchema).min(1).max(20),
    notes: zod_1.z.string().max(2000).optional(),
});
exports.updatePasswordEntrySchema = zod_1.z.object({
    title: zod_1.z.string().min(1).max(255).optional(),
    categoryId: exports.idSchema.optional(),
    fields: zod_1.z.array(exports.passwordFieldSchema).min(1).max(20).optional(),
    notes: zod_1.z.string().max(2000).optional(),
});
exports.passwordEntryParamsSchema = zod_1.z.object({
    id: exports.idSchema,
});
exports.passwordEntryQuerySchema = zod_1.z.object({
    page: zod_1.z.string().regex(/^\d+$/).optional(),
    limit: zod_1.z.string().regex(/^\d+$/).optional(),
    search: zod_1.z.string().optional(),
    categoryId: exports.idSchema.optional(),
    includeCategory: zod_1.z.enum(['true', 'false']).optional(),
    sortBy: zod_1.z.enum(['title', 'createdAt', 'updatedAt', 'lastAccessed']).optional(),
    sortOrder: zod_1.z.enum(['asc', 'desc']).optional(),
});
// Password generation schemas
exports.passwordGenerationSchema = zod_1.z.object({
    length: zod_1.z.number().min(4).max(256),
    includeUppercase: zod_1.z.boolean(),
    includeLowercase: zod_1.z.boolean(),
    includeNumbers: zod_1.z.boolean(),
    includeSymbols: zod_1.z.boolean(),
    excludeSimilar: zod_1.z.boolean(),
    excludeAmbiguous: zod_1.z.boolean(),
});
// Refresh token schema
exports.refreshTokenSchema = zod_1.z.object({
    refreshToken: zod_1.z.string().min(1),
});
// Common query schemas
exports.paginationQuerySchema = zod_1.z.object({
    page: zod_1.z.string().regex(/^\d+$/).optional(),
    limit: zod_1.z.string().regex(/^\d+$/).optional(),
});
exports.searchQuerySchema = zod_1.z.object({
    search: zod_1.z.string().min(1).max(255).optional(),
});
exports.sortQuerySchema = zod_1.z.object({
    sortBy: zod_1.z.string().max(50).optional(),
    sortOrder: zod_1.z.enum(['asc', 'desc']).optional(),
});
// Combined query schema
exports.baseQuerySchema = exports.paginationQuerySchema
    .merge(exports.searchQuerySchema)
    .merge(exports.sortQuerySchema);
// Utility schemas
exports.booleanStringSchema = zod_1.z.enum(['true', 'false']);
exports.dateStringSchema = zod_1.z.string().datetime();
exports.urlSchema = zod_1.z.string().url();
// Validation for common parameters
exports.userIdParamsSchema = zod_1.z.object({
    userId: exports.idSchema,
});
exports.categoryIdParamsSchema = zod_1.z.object({
    categoryId: exports.idSchema,
});
exports.passwordIdParamsSchema = zod_1.z.object({
    passwordId: exports.idSchema,
});
// File upload schemas
exports.fileUploadSchema = zod_1.z.object({
    fieldname: zod_1.z.string(),
    originalname: zod_1.z.string(),
    encoding: zod_1.z.string(),
    mimetype: zod_1.z.string(),
    size: zod_1.z.number(),
    destination: zod_1.z.string().optional(),
    filename: zod_1.z.string().optional(),
    path: zod_1.z.string().optional(),
    buffer: zod_1.z.instanceof(Buffer).optional(),
});
// Environment variable schemas
exports.envSchema = zod_1.z.object({
    NODE_ENV: zod_1.z.enum(['development', 'production', 'test']).default('development'),
    PORT: zod_1.z.string().regex(/^\d+$/).default('5000'),
    DATABASE_URL: zod_1.z.string().url(),
    JWT_SECRET: zod_1.z.string().min(32),
    JWT_REFRESH_SECRET: zod_1.z.string().min(32),
    JWT_EXPIRES_IN: zod_1.z.string().default('15m'),
    JWT_REFRESH_EXPIRES_IN: zod_1.z.string().default('7d'),
    ENCRYPTION_SECRET: zod_1.z.string().min(32),
    CORS_ORIGIN: zod_1.z.string().default('http://localhost:3000'),
    BCRYPT_SALT_ROUNDS: zod_1.z.string().regex(/^\d+$/).default('12'),
});
// Helper functions for validation
const validateEmail = (email) => {
    return exports.emailSchema.safeParse(email).success;
};
exports.validateEmail = validateEmail;
const validatePassword = (password) => {
    return exports.passwordSchema.safeParse(password).success;
};
exports.validatePassword = validatePassword;
const validateId = (id) => {
    return exports.idSchema.safeParse(id).success;
};
exports.validateId = validateId;
const validateUrl = (url) => {
    return exports.urlSchema.safeParse(url).success;
};
exports.validateUrl = validateUrl;
// Export all schemas for easy access
exports.schemas = {
    // Auth
    register: exports.registerSchema,
    login: exports.loginSchema,
    updateUser: exports.updateUserSchema,
    changePassword: exports.changePasswordSchema,
    forgotPassword: exports.forgotPasswordSchema,
    resetPassword: exports.resetPasswordSchema,
    refreshToken: exports.refreshTokenSchema,
    // Categories
    createCategory: exports.createCategorySchema,
    updateCategory: exports.updateCategorySchema,
    categoryParams: exports.categoryParamsSchema,
    categoryQuery: exports.categoryQuerySchema,
    // Password Entries
    createPasswordEntry: exports.createPasswordEntrySchema,
    updatePasswordEntry: exports.updatePasswordEntrySchema,
    passwordEntryParams: exports.passwordEntryParamsSchema,
    passwordEntryQuery: exports.passwordEntryQuerySchema,
    // Password Generation
    passwordGeneration: exports.passwordGenerationSchema,
    // Common
    id: exports.idSchema,
    email: exports.emailSchema,
    password: exports.passwordSchema,
    pagination: exports.paginationQuerySchema,
    search: exports.searchQuerySchema,
    sort: exports.sortQuerySchema,
    baseQuery: exports.baseQuerySchema,
    // Params
    userIdParams: exports.userIdParamsSchema,
    categoryIdParams: exports.categoryIdParamsSchema,
    passwordIdParams: exports.passwordIdParamsSchema,
    // Environment
    env: exports.envSchema,
};
//# sourceMappingURL=schemas.js.map
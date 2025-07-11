import { z } from 'zod';

// Common schemas
export const idSchema = z.string().cuid();
export const emailSchema = z.string().email();
export const passwordSchema = z.string().min(8).max(128);

// User schemas
export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  firstName: z.string().min(1).max(50).optional(),
  lastName: z.string().min(1).max(50).optional(),
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1),
});

export const updateUserSchema = z.object({
  firstName: z.string().min(1).max(50).optional(),
  lastName: z.string().min(1).max(50).optional(),
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: passwordSchema,
});

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1),
  newPassword: passwordSchema,
});

// Category schemas
export const createCategorySchema = z.object({
  name: z.string().min(1).max(150),
  color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  icon: z.string().max(50).optional(),
});

export const updateCategorySchema = z.object({
  name: z.string().min(1).max(150).optional(),
  color: z.string().regex(/^#[0-9A-F]{6}$/i).optional(),
  icon: z.string().max(50).optional(),
});

export const categoryParamsSchema = z.object({
  id: idSchema,
});

export const categoryQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).optional(),
  limit: z.string().regex(/^\d+$/).optional(),
  search: z.string().optional(),
  includeEntries: z.enum(['true', 'false']).optional(),
});

// Password Field schemas
export const passwordFieldSchema = z.object({
  name: z.string().min(1).max(100),
  value: z.string().min(0).max(1000),
  type: z.enum(['text', 'password', 'email', 'url', 'textarea']),
  isPassword: z.boolean().optional(),
});

// Password Entry schemas
export const createPasswordEntrySchema = z.object({
  title: z.string().min(1).max(255),
  categoryId: idSchema.optional(),
  fields: z.array(passwordFieldSchema).min(1).max(20),
  notes: z.string().max(2000).optional(),
});

export const updatePasswordEntrySchema = z.object({
  title: z.string().min(1).max(255).optional(),
  categoryId: idSchema.optional(),
  fields: z.array(passwordFieldSchema).min(1).max(20).optional(),
  notes: z.string().max(2000).optional(),
});

export const passwordEntryParamsSchema = z.object({
  id: idSchema,
});

export const passwordEntryQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).optional(),
  limit: z.string().regex(/^\d+$/).optional(),
  search: z.string().optional(),
  categoryId: idSchema.optional(),
  includeCategory: z.enum(['true', 'false']).optional(),
  sortBy: z.enum(['title', 'createdAt', 'updatedAt', 'lastAccessed']).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

// Password generation schemas
export const passwordGenerationSchema = z.object({
  length: z.number().min(4).max(256),
  includeUppercase: z.boolean(),
  includeLowercase: z.boolean(),
  includeNumbers: z.boolean(),
  includeSymbols: z.boolean(),
  excludeSimilar: z.boolean(),
  excludeAmbiguous: z.boolean(),
});

// Refresh token schema
export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1),
});

// Common query schemas
export const paginationQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).optional(),
  limit: z.string().regex(/^\d+$/).optional(),
});

export const searchQuerySchema = z.object({
  search: z.string().min(1).max(255).optional(),
});

export const sortQuerySchema = z.object({
  sortBy: z.string().max(50).optional(),
  sortOrder: z.enum(['asc', 'desc']).optional(),
});

// Combined query schema
export const baseQuerySchema = paginationQuerySchema
  .merge(searchQuerySchema)
  .merge(sortQuerySchema);

// Utility schemas
export const booleanStringSchema = z.enum(['true', 'false']);
export const dateStringSchema = z.string().datetime();
export const urlSchema = z.string().url();

// Validation for common parameters
export const userIdParamsSchema = z.object({
  userId: idSchema,
});

export const categoryIdParamsSchema = z.object({
  categoryId: idSchema,
});

export const passwordIdParamsSchema = z.object({
  passwordId: idSchema,
});

// File upload schemas
export const fileUploadSchema = z.object({
  fieldname: z.string(),
  originalname: z.string(),
  encoding: z.string(),
  mimetype: z.string(),
  size: z.number(),
  destination: z.string().optional(),
  filename: z.string().optional(),
  path: z.string().optional(),
  buffer: z.instanceof(Buffer).optional(),
});

// Environment variable schemas
export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().regex(/^\d+$/).default('5000'),
  DATABASE_URL: z.string().url(),
  JWT_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('15m'),
  JWT_REFRESH_EXPIRES_IN: z.string().default('7d'),
  ENCRYPTION_SECRET: z.string().min(32),
  CORS_ORIGIN: z.string().default('http://localhost:3000'),
  BCRYPT_SALT_ROUNDS: z.string().regex(/^\d+$/).default('12'),
});

// Helper functions for validation
export const validateEmail = (email: string): boolean => {
  return emailSchema.safeParse(email).success;
};

export const validatePassword = (password: string): boolean => {
  return passwordSchema.safeParse(password).success;
};

export const validateId = (id: string): boolean => {
  return idSchema.safeParse(id).success;
};

export const validateUrl = (url: string): boolean => {
  return urlSchema.safeParse(url).success;
};

// Export all schemas for easy access
export const schemas = {
  // Auth
  register: registerSchema,
  login: loginSchema,
  updateUser: updateUserSchema,
  changePassword: changePasswordSchema,
  forgotPassword: forgotPasswordSchema,
  resetPassword: resetPasswordSchema,
  refreshToken: refreshTokenSchema,
  
  // Categories
  createCategory: createCategorySchema,
  updateCategory: updateCategorySchema,
  categoryParams: categoryParamsSchema,
  categoryQuery: categoryQuerySchema,
  
  // Password Entries
  createPasswordEntry: createPasswordEntrySchema,
  updatePasswordEntry: updatePasswordEntrySchema,
  passwordEntryParams: passwordEntryParamsSchema,
  passwordEntryQuery: passwordEntryQuerySchema,
  
  // Password Generation
  passwordGeneration: passwordGenerationSchema,
  
  // Common
  id: idSchema,
  email: emailSchema,
  password: passwordSchema,
  pagination: paginationQuerySchema,
  search: searchQuerySchema,
  sort: sortQuerySchema,
  baseQuery: baseQuerySchema,
  
  // Params
  userIdParams: userIdParamsSchema,
  categoryIdParams: categoryIdParamsSchema,
  passwordIdParams: passwordIdParamsSchema,
  
  // Environment
  env: envSchema,
}; 
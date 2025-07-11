import prisma from '@/config/database';
import { encryptWithUserKey, decryptWithUserKey } from '@/utils/encryption';
import { throwNotFoundError } from '@/middleware/errorHandler';
import { config } from '@/config';
import {
  PasswordEntry,
  PasswordEntryWithCategory,
  CreatePasswordEntryRequest,
  UpdatePasswordEntryRequest,
  DecryptedPasswordData,
  PasswordEntryQueryOptions,
  PaginatedResponse
} from '@/types';

/**
 * Create a new password entry
 */
export async function createPasswordEntry(
  userId: string, 
  data: CreatePasswordEntryRequest
): Promise<PasswordEntry> {
  // Encrypt the password fields
  const encryptedData = encryptPasswordFields(data.fields, userId);

  const passwordEntry = await prisma.passwordEntry.create({
    data: {
      userId,
      categoryId: data.categoryId || null,
      title: data.title,
      encryptedData,
      notes: data.notes || null,
    },
    select: {
      id: true,
      userId: true,
      categoryId: true,
      title: true,
      encryptedData: true,
      notes: true,
      createdAt: true,
      updatedAt: true,
      lastAccessed: true,
    },
  });

  return passwordEntry as PasswordEntry;
}

/**
 * Get paginated password entries for a user
 */
export async function getPasswordEntries(
  userId: string, 
  options: PasswordEntryQueryOptions
): Promise<PaginatedResponse<PasswordEntryWithCategory>> {
  const { page = 1, limit = 10, search, categoryId, includeCategory = false } = options;
  const skip = (page - 1) * limit;

  // Build where clause
  const where: any = {
    userId,
    ...(categoryId && { categoryId }),
    ...(search && {
      OR: [
        { title: { contains: search, mode: 'insensitive' } },
        { notes: { contains: search, mode: 'insensitive' } },
      ],
    }),
  };

  // Get total count
  const total = await prisma.passwordEntry.count({ where });

  // Get entries
  const entries = await prisma.passwordEntry.findMany({
    where,
    skip,
    take: limit,
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      userId: true,
      categoryId: true,
      title: true,
      encryptedData: true,
      notes: true,
      createdAt: true,
      updatedAt: true,
      lastAccessed: true,
      ...(includeCategory && {
        category: {
          select: {
            id: true,
            name: true,
            color: true,
            icon: true,
          },
        },
      }),
    },
  });

  const totalPages = Math.ceil(total / limit);

  return {
    data: entries as PasswordEntryWithCategory[],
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
 * Get a single password entry by ID
 */
export async function getPasswordEntryById(
  id: string, 
  userId: string, 
  decrypt: boolean = false
): Promise<PasswordEntryWithCategory> {
  const entry = await prisma.passwordEntry.findFirst({
    where: { id, userId },
    select: {
      id: true,
      userId: true,
      categoryId: true,
      title: true,
      encryptedData: true,
      notes: true,
      createdAt: true,
      updatedAt: true,
      lastAccessed: true,
      category: {
        select: {
          id: true,
          name: true,
          color: true,
          icon: true,
        },
      },
    },
  });

  if (!entry) {
    throwNotFoundError('Password entry not found');
  }

  // If decrypt is requested, decrypt the data
  if (decrypt) {
    const decryptedFields = decryptPasswordFields(entry.encryptedData, userId);
    return {
      ...entry,
      decryptedData: decryptedFields,
    } as PasswordEntryWithCategory;
  }

  return entry as PasswordEntryWithCategory;
}

/**
 * Update a password entry
 */
export async function updatePasswordEntry(
  id: string, 
  userId: string, 
  data: UpdatePasswordEntryRequest
): Promise<PasswordEntry> {
  // Verify ownership
  const existingEntry = await prisma.passwordEntry.findFirst({
    where: { id, userId },
    select: { id: true },
  });

  if (!existingEntry) {
    throwNotFoundError('Password entry not found');
  }

  // Prepare update data
  const updateData: any = {
    ...(data.title && { title: data.title }),
    ...(data.categoryId !== undefined && { categoryId: data.categoryId }),
    ...(data.notes !== undefined && { notes: data.notes }),
  };

  // Encrypt new fields if provided
  if (data.fields) {
    updateData.encryptedData = encryptPasswordFields(data.fields, userId);
  }

  const updatedEntry = await prisma.passwordEntry.update({
    where: { id },
    data: updateData,
    select: {
      id: true,
      userId: true,
      categoryId: true,
      title: true,
      encryptedData: true,
      notes: true,
      createdAt: true,
      updatedAt: true,
      lastAccessed: true,
    },
  });

  return updatedEntry as PasswordEntry;
}

/**
 * Delete a password entry
 */
export async function deletePasswordEntry(id: string, userId: string): Promise<void> {
  const entry = await prisma.passwordEntry.findFirst({
    where: { id, userId },
    select: { id: true },
  });

  if (!entry) {
    throwNotFoundError('Password entry not found');
  }

  await prisma.passwordEntry.delete({
    where: { id },
  });
}

/**
 * Update last accessed timestamp
 */
export async function updateLastAccessed(id: string, userId: string): Promise<void> {
  const entry = await prisma.passwordEntry.findFirst({
    where: { id, userId },
    select: { id: true },
  });

  if (entry) {
    await prisma.passwordEntry.update({
      where: { id },
      data: { lastAccessed: new Date() },
    });
  }
}

/**
 * Get passwords by category
 */
export async function getPasswordsByCategory(
  categoryId: string, 
  userId: string, 
  options: { page: number; limit: number }
): Promise<PaginatedResponse<PasswordEntry>> {
  const { page = 1, limit = 10 } = options;
  const skip = (page - 1) * limit;

  // Verify category ownership
  const category = await prisma.category.findFirst({
    where: { id: categoryId, userId },
    select: { id: true },
  });

  if (!category) {
    throwNotFoundError('Category not found');
  }

  const where = { userId, categoryId };

  const total = await prisma.passwordEntry.count({ where });

  const entries = await prisma.passwordEntry.findMany({
    where,
    skip,
    take: limit,
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      userId: true,
      categoryId: true,
      title: true,
      encryptedData: true,
      notes: true,
      createdAt: true,
      updatedAt: true,
      lastAccessed: true,
    },
  });

  const totalPages = Math.ceil(total / limit);

  return {
    data: entries as PasswordEntry[],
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
 * Search passwords by title and notes
 */
export async function searchPasswords(
  query: string, 
  userId: string, 
  options: { page: number; limit: number }
): Promise<PaginatedResponse<PasswordEntryWithCategory>> {
  const { page = 1, limit = 10 } = options;
  const skip = (page - 1) * limit;

  const where = {
    userId,
    OR: [
      { title: { contains: query, mode: 'insensitive' as const } },
      { notes: { contains: query, mode: 'insensitive' as const } },
    ],
  };

  const total = await prisma.passwordEntry.count({ where });

  const entries = await prisma.passwordEntry.findMany({
    where,
    skip,
    take: limit,
    orderBy: { updatedAt: 'desc' },
    select: {
      id: true,
      userId: true,
      categoryId: true,
      title: true,
      encryptedData: true,
      notes: true,
      createdAt: true,
      updatedAt: true,
      lastAccessed: true,
      category: {
        select: {
          id: true,
          name: true,
          color: true,
          icon: true,
        },
      },
    },
  });

  const totalPages = Math.ceil(total / limit);

  return {
    data: entries as PasswordEntryWithCategory[],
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
 * Encrypt password fields for storage
 */
function encryptPasswordFields(fields: any[], userId: string): string {
  const data: DecryptedPasswordData = { fields };
  const jsonData = JSON.stringify(data);
  return encryptWithUserKey(jsonData, userId, config.encryption.secret);
}

/**
 * Decrypt password fields from storage
 */
function decryptPasswordFields(encryptedData: string, userId: string): DecryptedPasswordData {
  try {
    const jsonData = decryptWithUserKey(encryptedData, userId, config.encryption.secret);
    return JSON.parse(jsonData) as DecryptedPasswordData;
  } catch (error) {
    throw new Error('Failed to decrypt password data');
  }
} 
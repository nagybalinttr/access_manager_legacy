import prisma from '@/config/database';
import { hashPassword, comparePassword } from '@/utils/encryption';
import { generateAccessToken, generateRefreshToken } from '@/utils/jwt';
import { throwNotFoundError, throwConflictError, throwAuthError } from '@/middleware/errorHandler';
import { 
  UserResponse, 
  CreateUserRequest, 
  LoginRequest, 
  AuthResponse,
  RefreshTokenPayload 
} from '@/types';

/**
 * Create a new user
 */
export async function createUser(userData: CreateUserRequest): Promise<UserResponse> {
  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: userData.email },
  });

  if (existingUser) {
    throwConflictError('User with this email already exists');
  }

  // Hash password
  const passwordHash = await hashPassword(userData.password);

  // Create user
  const user = await prisma.user.create({
    data: {
      email: userData.email,
      passwordHash,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      isVerified: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user as UserResponse;
}

/**
 * Register a new user and return auth response
 */
export async function registerUser(userData: CreateUserRequest): Promise<AuthResponse> {
  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email: userData.email },
  });

  if (existingUser) {
    throwConflictError('User with this email already exists');
  }

  // Hash password
  const passwordHash = await hashPassword(userData.password);

  // Create user
  const user = await prisma.user.create({
    data: {
      email: userData.email,
      passwordHash,
      firstName: userData.firstName || null,
      lastName: userData.lastName || null,
      isVerified: true, // Auto-verify for now
    },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      isVerified: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  // Generate tokens
  const accessToken = generateAccessToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const refreshTokenId = `refresh_${user.id}_${Date.now()}`;
  const refreshToken = generateRefreshToken({
    userId: user.id,
    tokenId: refreshTokenId,
  });

  // Store refresh token in database
  await prisma.session.create({
    data: {
      userId: user.id,
      refreshToken: refreshTokenId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    },
  });

  return {
    user: user as UserResponse,
    accessToken,
    refreshToken,
  };
}

/**
 * Authenticate user login
 */
export async function loginUser(credentials: LoginRequest): Promise<AuthResponse> {
  // Find user by email
  const user = await prisma.user.findUnique({
    where: { email: credentials.email },
    select: {
      id: true,
      email: true,
      passwordHash: true,
      firstName: true,
      lastName: true,
      role: true,
      isVerified: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throwAuthError('Invalid email or password');
  }

  // Check password
  const isValidPassword = await comparePassword(credentials.password, user.passwordHash);
  if (!isValidPassword) {
    throwAuthError('Invalid email or password');
  }

  // Check if user is verified
  if (!user.isVerified) {
    throwAuthError('Please verify your email before logging in');
  }

  // Generate tokens
  const accessToken = generateAccessToken({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  const refreshTokenId = `refresh_${user.id}_${Date.now()}`;
  const refreshToken = generateRefreshToken({
    userId: user.id,
    tokenId: refreshTokenId,
  });

  // Store refresh token in database
  await prisma.session.create({
    data: {
      userId: user.id,
      refreshToken: refreshTokenId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    },
  });

  // Clean up old sessions (keep only last 5)
  const userSessions = await prisma.session.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: 'desc' },
    skip: 5,
  });

  if (userSessions.length > 0) {
    await prisma.session.deleteMany({
      where: {
        id: {
          in: userSessions.map(s => s.id),
        },
      },
    });
  }

  const userResponse: UserResponse = {
    id: user.id,
    email: user.email,
    firstName: user.firstName || null,
    lastName: user.lastName || null,
    role: user.role,
    isVerified: user.isVerified,
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
  };

  return {
    user: userResponse,
    accessToken,
    refreshToken,
  };
}

/**
 * Refresh access token
 */
export async function refreshAccessToken(tokenPayload: RefreshTokenPayload): Promise<AuthResponse> {
  // Find session
  const session = await prisma.session.findFirst({
    where: {
      refreshToken: tokenPayload.tokenId,
      userId: tokenPayload.userId,
      expiresAt: {
        gt: new Date(),
      },
    },
    include: {
      user: {
        select: {
          id: true,
          email: true,
          firstName: true,
          lastName: true,
          role: true,
          isVerified: true,
          createdAt: true,
          updatedAt: true,
        },
      },
    },
  });

  if (!session) {
    throwAuthError('Invalid refresh token');
  }

  // Generate new tokens
  const accessToken = generateAccessToken({
    userId: session.user.id,
    email: session.user.email,
    role: session.user.role,
  });

  const newRefreshTokenId = `refresh_${session.user.id}_${Date.now()}`;
  const refreshToken = generateRefreshToken({
    userId: session.user.id,
    tokenId: newRefreshTokenId,
  });

  // Update session
  await prisma.session.update({
    where: { id: session.id },
    data: {
      refreshToken: newRefreshTokenId,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    },
  });

  return {
    user: session.user as UserResponse,
    accessToken,
    refreshToken,
  };
}

/**
 * Logout user (invalidate refresh token)
 */
export async function logoutUser(userId: string, refreshTokenId: string): Promise<void> {
  await prisma.session.deleteMany({
    where: {
      userId,
      refreshToken: refreshTokenId,
    },
  });
}

/**
 * Get user by ID
 */
export async function getUserById(id: string): Promise<UserResponse> {
  const user = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      isVerified: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  if (!user) {
    throwNotFoundError('User not found');
  }

  return user as UserResponse;
}

/**
 * Update user profile
 */
export async function updateUserProfile(
  userId: string,
  updates: { firstName?: string; lastName?: string }
): Promise<UserResponse> {
  const user = await prisma.user.update({
    where: { id: userId },
    data: updates,
    select: {
      id: true,
      email: true,
      firstName: true,
      lastName: true,
      role: true,
      isVerified: true,
      createdAt: true,
      updatedAt: true,
    },
  });

  return user as UserResponse;
}

/**
 * Change user password
 */
export async function changeUserPassword(
  userId: string,
  currentPassword: string,
  newPassword: string
): Promise<void> {
  // Get current user
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      passwordHash: true,
    },
  });

  if (!user) {
    throwNotFoundError('User not found');
  }

  // Verify current password
  const isValidPassword = await comparePassword(currentPassword, user.passwordHash);
  if (!isValidPassword) {
    throwAuthError('Current password is incorrect');
  }

  // Hash new password
  const newPasswordHash = await hashPassword(newPassword);

  // Update password
  await prisma.user.update({
    where: { id: userId },
    data: {
      passwordHash: newPasswordHash,
    },
  });

  // Invalidate all sessions except current one
  await prisma.session.deleteMany({
    where: {
      userId,
    },
  });
}

/**
 * Delete user account
 */
export async function deleteUserAccount(userId: string): Promise<void> {
  // This will cascade delete all related data due to Prisma schema
  await prisma.user.delete({
    where: { id: userId },
  });
}

/**
 * Verify user email
 */
export async function verifyUserEmail(userId: string): Promise<void> {
  await prisma.user.update({
    where: { id: userId },
    data: {
      isVerified: true,
    },
  });
}

/**
 * Get user statistics
 */
export async function getUserStats(userId: string): Promise<{
  totalCategories: number;
  totalPasswords: number;
  recentPasswordsCount: number;
}> {
  const [totalCategories, totalPasswords, recentPasswords] = await Promise.all([
    prisma.category.count({
      where: { userId },
    }),
    prisma.passwordEntry.count({
      where: { userId },
    }),
    prisma.passwordEntry.count({
      where: {
        userId,
        createdAt: {
          gte: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Last 30 days
        },
      },
    }),
  ]);

  return {
    totalCategories,
    totalPasswords,
    recentPasswordsCount: recentPasswords,
  };
} 
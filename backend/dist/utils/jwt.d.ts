import { JwtPayload, RefreshTokenPayload } from '@/types';
/**
 * Generates an access token for a user
 */
export declare function generateAccessToken(payload: Omit<JwtPayload, 'iat' | 'exp'>): string;
/**
 * Generates a refresh token for a user
 */
export declare function generateRefreshToken(payload: Omit<RefreshTokenPayload, 'iat' | 'exp'>): string;
/**
 * Verifies and decodes an access token
 */
export declare function verifyAccessToken(token: string): JwtPayload;
/**
 * Verifies and decodes a refresh token
 */
export declare function verifyRefreshToken(token: string): RefreshTokenPayload;
/**
 * Extracts token from Authorization header
 */
export declare function extractTokenFromHeader(authHeader: string | undefined): string | null;
/**
 * Checks if a token is expired
 */
export declare function isTokenExpired(token: string): boolean;
/**
 * Gets the expiration time of a token
 */
export declare function getTokenExpiration(token: string): Date | null;
//# sourceMappingURL=jwt.d.ts.map
/**
 * Derives a key from a password using PBKDF2
 */
export declare function deriveKey(password: string, salt: Buffer): Buffer;
/**
 * Encrypts data using AES-256-CBC
 */
export declare function encrypt(data: string, password?: string): string;
/**
 * Decrypts data using AES-256-CBC
 */
export declare function decrypt(encryptedData: string, password?: string): string;
/**
 * Encrypts data with user-specific key derivation
 */
export declare function encryptWithUserKey(data: string, userId: string, masterKey: string): string;
/**
 * Decrypts data with user-specific key derivation
 */
export declare function decryptWithUserKey(encryptedData: string, userId: string, masterKey: string): string;
/**
 * Generates a random salt
 */
export declare function generateSalt(): Buffer;
/**
 * Generates a secure random token
 */
export declare function generateSecureToken(length?: number): string;
/**
 * Hashes a password using bcrypt
 */
export declare function hashPassword(password: string): Promise<string>;
/**
 * Compares a password with its hash
 */
export declare function comparePassword(password: string, hash: string): Promise<boolean>;
/**
 * Creates a hash of sensitive data for integrity checking
 */
export declare function createDataHash(data: string): string;
/**
 * Verifies data integrity using hash
 */
export declare function verifyDataHash(data: string, hash: string): boolean;
//# sourceMappingURL=encryption.d.ts.map
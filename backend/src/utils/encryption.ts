import { createCipheriv, createDecipheriv, createHash, randomBytes, pbkdf2Sync } from 'node:crypto';
import bcrypt from 'bcrypt';
import { config } from '@/config';

const ALGORITHM = 'aes-256-cbc';
const IV_LENGTH = 16;
const SALT_LENGTH = 64;

/**
 * Derives a key from a password using PBKDF2
 */
export function deriveKey(password: string, salt: Buffer): Buffer {
  return pbkdf2Sync(password, salt, 100000, 32, 'sha512');
}

/**
 * Encrypts data using AES-256-CBC
 */
export function encrypt(data: string, password?: string): string {
  try {
    const key = password 
      ? deriveKey(password, Buffer.from(config.encryption.secret, 'utf8'))
      : Buffer.from(config.encryption.secret, 'utf8').slice(0, 32);
    
    const iv = randomBytes(IV_LENGTH);
    const cipher = createCipheriv(ALGORITHM, key, iv);
    
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    // Combine IV and encrypted data
    const result = iv.toString('hex') + ':' + encrypted;
    
    return result;
  } catch (error) {
    throw new Error('Encryption failed');
  }
}

/**
 * Decrypts data using AES-256-CBC
 */
export function decrypt(encryptedData: string, password?: string): string {
  try {
    const parts = encryptedData.split(':');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      throw new Error('Invalid encrypted data format');
    }
    
    const ivHex = parts[0];
    const encryptedHex = parts[1];
    
    const iv = Buffer.from(ivHex, 'hex');
    const key = password 
      ? deriveKey(password, Buffer.from(config.encryption.secret, 'utf8'))
      : Buffer.from(config.encryption.secret, 'utf8').slice(0, 32);
    
    const decipher = createDecipheriv(ALGORITHM, key, iv);
    
    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    throw new Error('Decryption failed');
  }
}

/**
 * Encrypts data with user-specific key derivation
 */
export function encryptWithUserKey(data: string, userId: string, masterKey: string): string {
  try {
    const salt = createHash('sha256').update(userId).digest();
    const key = deriveKey(masterKey, salt);
    
    const iv = randomBytes(IV_LENGTH);
    const cipher = createCipheriv(ALGORITHM, key, iv);
    
    let encrypted = cipher.update(data, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    return iv.toString('hex') + ':' + encrypted;
  } catch (error) {
    throw new Error('User-specific encryption failed');
  }
}

/**
 * Decrypts data with user-specific key derivation
 */
export function decryptWithUserKey(encryptedData: string, userId: string, masterKey: string): string {
  try {
    const parts = encryptedData.split(':');
    if (parts.length !== 2 || !parts[0] || !parts[1]) {
      throw new Error('Invalid encrypted data format');
    }
    
    const ivHex = parts[0];
    const encryptedHex = parts[1];
    
    const iv = Buffer.from(ivHex, 'hex');
    const salt = createHash('sha256').update(userId).digest();
    const key = deriveKey(masterKey, salt);
    
    const decipher = createDecipheriv(ALGORITHM, key, iv);
    
    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (error) {
    throw new Error('User-specific decryption failed');
  }
}

/**
 * Generates a random salt
 */
export function generateSalt(): Buffer {
  return randomBytes(SALT_LENGTH);
}

/**
 * Generates a secure random token
 */
export function generateSecureToken(length: number = 32): string {
  return randomBytes(length).toString('hex');
}

/**
 * Hashes a password using bcrypt
 */
export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, config.security.bcryptSaltRounds);
}

/**
 * Compares a password with its hash
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

/**
 * Creates a hash of sensitive data for integrity checking
 */
export function createDataHash(data: string): string {
  return createHash('sha256').update(data).digest('hex');
}

/**
 * Verifies data integrity using hash
 */
export function verifyDataHash(data: string, hash: string): boolean {
  return createDataHash(data) === hash;
} 
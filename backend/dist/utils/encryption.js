"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deriveKey = deriveKey;
exports.encrypt = encrypt;
exports.decrypt = decrypt;
exports.encryptWithUserKey = encryptWithUserKey;
exports.decryptWithUserKey = decryptWithUserKey;
exports.generateSalt = generateSalt;
exports.generateSecureToken = generateSecureToken;
exports.hashPassword = hashPassword;
exports.comparePassword = comparePassword;
exports.createDataHash = createDataHash;
exports.verifyDataHash = verifyDataHash;
const node_crypto_1 = require("node:crypto");
const bcrypt_1 = __importDefault(require("bcrypt"));
const config_1 = require("@/config");
const ALGORITHM = 'aes-256-cbc';
const IV_LENGTH = 16;
const SALT_LENGTH = 64;
/**
 * Derives a key from a password using PBKDF2
 */
function deriveKey(password, salt) {
    return (0, node_crypto_1.pbkdf2Sync)(password, salt, 100000, 32, 'sha512');
}
/**
 * Encrypts data using AES-256-CBC
 */
function encrypt(data, password) {
    try {
        const key = password
            ? deriveKey(password, Buffer.from(config_1.config.encryption.secret, 'utf8'))
            : Buffer.from(config_1.config.encryption.secret, 'utf8').slice(0, 32);
        const iv = (0, node_crypto_1.randomBytes)(IV_LENGTH);
        const cipher = (0, node_crypto_1.createCipheriv)(ALGORITHM, key, iv);
        let encrypted = cipher.update(data, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        // Combine IV and encrypted data
        const result = iv.toString('hex') + ':' + encrypted;
        return result;
    }
    catch (error) {
        throw new Error('Encryption failed');
    }
}
/**
 * Decrypts data using AES-256-CBC
 */
function decrypt(encryptedData, password) {
    try {
        const parts = encryptedData.split(':');
        if (parts.length !== 2 || !parts[0] || !parts[1]) {
            throw new Error('Invalid encrypted data format');
        }
        const ivHex = parts[0];
        const encryptedHex = parts[1];
        const iv = Buffer.from(ivHex, 'hex');
        const key = password
            ? deriveKey(password, Buffer.from(config_1.config.encryption.secret, 'utf8'))
            : Buffer.from(config_1.config.encryption.secret, 'utf8').slice(0, 32);
        const decipher = (0, node_crypto_1.createDecipheriv)(ALGORITHM, key, iv);
        let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    }
    catch (error) {
        throw new Error('Decryption failed');
    }
}
/**
 * Encrypts data with user-specific key derivation
 */
function encryptWithUserKey(data, userId, masterKey) {
    try {
        const salt = (0, node_crypto_1.createHash)('sha256').update(userId).digest();
        const key = deriveKey(masterKey, salt);
        const iv = (0, node_crypto_1.randomBytes)(IV_LENGTH);
        const cipher = (0, node_crypto_1.createCipheriv)(ALGORITHM, key, iv);
        let encrypted = cipher.update(data, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        return iv.toString('hex') + ':' + encrypted;
    }
    catch (error) {
        throw new Error('User-specific encryption failed');
    }
}
/**
 * Decrypts data with user-specific key derivation
 */
function decryptWithUserKey(encryptedData, userId, masterKey) {
    try {
        const parts = encryptedData.split(':');
        if (parts.length !== 2 || !parts[0] || !parts[1]) {
            throw new Error('Invalid encrypted data format');
        }
        const ivHex = parts[0];
        const encryptedHex = parts[1];
        const iv = Buffer.from(ivHex, 'hex');
        const salt = (0, node_crypto_1.createHash)('sha256').update(userId).digest();
        const key = deriveKey(masterKey, salt);
        const decipher = (0, node_crypto_1.createDecipheriv)(ALGORITHM, key, iv);
        let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        return decrypted;
    }
    catch (error) {
        throw new Error('User-specific decryption failed');
    }
}
/**
 * Generates a random salt
 */
function generateSalt() {
    return (0, node_crypto_1.randomBytes)(SALT_LENGTH);
}
/**
 * Generates a secure random token
 */
function generateSecureToken(length = 32) {
    return (0, node_crypto_1.randomBytes)(length).toString('hex');
}
/**
 * Hashes a password using bcrypt
 */
async function hashPassword(password) {
    return bcrypt_1.default.hash(password, config_1.config.security.bcryptSaltRounds);
}
/**
 * Compares a password with its hash
 */
async function comparePassword(password, hash) {
    return bcrypt_1.default.compare(password, hash);
}
/**
 * Creates a hash of sensitive data for integrity checking
 */
function createDataHash(data) {
    return (0, node_crypto_1.createHash)('sha256').update(data).digest('hex');
}
/**
 * Verifies data integrity using hash
 */
function verifyDataHash(data, hash) {
    return createDataHash(data) === hash;
}
//# sourceMappingURL=encryption.js.map
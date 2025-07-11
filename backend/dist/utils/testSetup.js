"use strict";
// import { config } from '@/config'
// Set test environment
process.env.NODE_ENV = 'test';
process.env.DATABASE_URL = 'postgresql://test:test@localhost:5432/test_db';
// Mock console methods for cleaner test output
global.console = {
    ...console,
    log: jest.fn(),
    debug: jest.fn(),
    info: jest.fn(),
    warn: jest.fn(),
    error: jest.fn(),
};
// Setup test database before running tests
beforeAll(async () => {
    // Database setup logic would go here
    // For now, just a placeholder
});
// Clean up after tests
afterAll(async () => {
    // Database cleanup logic would go here
    // For now, just a placeholder
});
// Clear all mocks after each test
afterEach(() => {
    jest.clearAllMocks();
});
//# sourceMappingURL=testSetup.js.map
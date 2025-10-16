import { describe, test, expect, beforeAll, beforeEach, afterEach, jest } from '@jest/globals';
import request from 'supertest';
import express from 'express';

// Mocking must happen at the top level, before any imports.
jest.unstable_mockModule('../../utils/generateToken.js', () => ({
  generateToken: jest.fn(() => 'mock-jwt-token'),
}));

describe('Validation Testing: User Registration - User Requirements & Usability', () => {
  let app;
  let User;
  let userRoutes;

  // We use beforeAll to dynamically import modules after mocking.
  // This prevents "Cannot redeclare block-scoped variable" errors when running multiple test files.
  beforeAll(async () => {
    User = (await import('../../models/User.js')).User;
    userRoutes = (await import('../../routes/userRoutes.js')).default;

    app = express();
    app.use(express.json());
    app.use('/api/users', userRoutes);

    // Add a generic error handler to catch errors from express-async-handler
    app.use((err, req, res, next) => {
      const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
      res.status(statusCode).json({ message: err.message });
    });
  });

  beforeEach(async () => {
    // Clear database before each test
    if (User) {
        await User.deleteMany({});
    }
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('Usability Requirements Tests', () => {
    test('TC-VAL-001: Clear and helpful error messages for missing fields', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('Name, email and password are required');
    });

    test('TC-VAL-002: Specific error message for duplicate email', async () => {
      // Create first user
      await request(app)
        .post('/api/users/register')
        .send({
          name: 'First User',
          email: 'duplicate@example.com',
          password: 'password123'
        });

      // Try to create second user with same email
      const response = await request(app)
        .post('/api/users/register')
        .send({
          name: 'Second User',
          email: 'duplicate@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toBe('User already exists');
    });

    test('TC-VAL-003: Consistent response format for all error cases', async () => {
      const testCases = [
        { data: {}, expectedMessage: 'Name, email and password are required' },
        { data: { name: 'Test' }, expectedMessage: 'Name, email and password are required' },
        { data: { name: 'Test', email: 'test@example.com' }, expectedMessage: 'Name, email and password are required' }
      ];

      for (const testCase of testCases) {
        const response = await request(app)
          .post('/api/users/register')
          .send(testCase.data);

        expect(response.status).toBe(400);
        expect(response.body).toHaveProperty('message');
        expect(response.body.message).toBe(testCase.expectedMessage);
      }
    });

    test('TC-VAL-004: Success response includes all necessary user information', async () => {
      const userData = {
        name: 'John Doe',
        email: 'john@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/users/register')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('_id');
      expect(response.body).toHaveProperty('name', userData.name);
      expect(response.body).toHaveProperty('email', userData.email);
      expect(response.body).toHaveProperty('isAdmin', false);
      expect(response.body).toHaveProperty('token');
    });

    test('TC-VAL-005: Response time is acceptable for user registration', async () => {
      const userData = {
        name: 'Performance Test User',
        email: 'performance@example.com',
        password: 'password123'
      };

      const startTime = Date.now();
      const response = await request(app)
        .post('/api/users/register')
        .send(userData);
      const endTime = Date.now();

      expect(response.status).toBe(201);
      expect(endTime - startTime).toBeLessThan(5000); // Should complete within 5 seconds
    });
  });

  describe('Error Handling Requirements Tests', () => {
    test('TC-VAL-008: No sensitive information leaked in error messages', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          name: 'Test User',
          email: 'test@example.com',
          password: 'password123'
        });

      // Check that password is not in response
      expect(response.body).not.toHaveProperty('password');
      expect(JSON.stringify(response.body)).not.toContain('password123');
    });
  });

  describe('Security Requirements Tests', () => {
    test('TC-VAL-011: Password is never returned in API responses', async () => {
      const userData = {
        name: 'Security Test User',
        email: 'security@example.com',
        password: 'secretpassword123'
      };

      const response = await request(app)
        .post('/api/users/register')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body).not.toHaveProperty('password');
      expect(JSON.stringify(response.body)).not.toContain('secretpassword123');
    });

    test('TC-VAL-012: User cannot set admin privileges through regular registration', async () => {
      const userData = {
        name: 'Regular User',
        email: 'regular@example.com',
        password: 'password123',
        isAdmin: true // Attempt to set admin flag
      };

      const response = await request(app)
        .post('/api/users/register')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body.isAdmin).toBe(false); // Should remain false
    });
  });

  describe('Data Integrity Requirements Tests', () => {
    test('TC-VAL-015: Email addresses are normalized (lowercase)', async () => {
      const userData = {
        name: 'Case Test User',
        email: 'CASE.TEST@EXAMPLE.COM',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/users/register')
        .send(userData);

      expect(response.status).toBe(201);
      expect(response.body.email).toBe('case.test@example.com');
    });
  });
});
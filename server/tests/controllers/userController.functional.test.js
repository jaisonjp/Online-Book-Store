import { describe, test, expect, beforeAll, beforeEach, afterEach, jest } from '@jest/globals';
import request from 'supertest';
import express from 'express';

// Mocking must happen at the top level, before any imports.
jest.unstable_mockModule('../../utils/generateToken.js', () => ({
  generateToken: jest.fn((id) => `mock-jwt-token-for-${id}`),
}));

describe('Functional Testing: User Registration - Verification Tests', () => {
  let app;
  let User;
  let userRoutes;
  let generateToken;

  // We use beforeAll to dynamically import modules after mocking.
  beforeAll(async () => {
    User = (await import('../../models/User.js')).User;
    userRoutes = (await import('../../routes/userRoutes.js')).default;
    generateToken = (await import('../../utils/generateToken.js')).generateToken;

    app = express();
    app.use(express.json());
    app.use('/api/users', userRoutes);

    // Add a generic error handler to catch errors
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

  describe('Database Connectivity Tests', () => {
    test('TC-FUNC-001: Database connection is working', async () => {
      const testUser = new User({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      });
      
      const savedUser = await testUser.save();
      expect(savedUser._id).toBeDefined();
      expect(savedUser.name).toBe('Test User');
    });
  });

  describe('Functional Correctness Tests', () => {
    test('TC-FUNC-010: User registration creates correct user object', async () => {
      const userData = {
        name: 'Jane Smith',
        email: 'jane.smith@example.com',
        password: 'MySecurePassword123'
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
      expect(response.body).not.toHaveProperty('password');
    });

    test('TC-FUNC-011: Password is properly hashed', async () => {
      const userData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'plaintextpassword'
      };

      await request(app)
        .post('/api/users/register')
        .send(userData);

      const user = await User.findOne({ email: userData.email });
      expect(user).toBeDefined();
      expect(user.password).not.toBe(userData.password);
      expect(user.password).toMatch(/^\$2[aby]\$\d+\$/);
    });

    test('TC-FUNC-012: Email uniqueness constraint', async () => {
      await User.create({ name: 'First User', email: 'unique@example.com', password: 'password123' });

      const response = await request(app)
        .post('/api/users/register')
        .send({
          name: 'Second User',
          email: 'unique@example.com',
          password: 'differentpassword'
        });

      expect(response.status).toBe(400);
      expect(response.body.message).toContain('User already exists');
    });

    test('TC-FUNC-015: JWT token generation and validation', async () => {
      const userData = {
        name: 'Token Test User',
        email: 'token@example.com',
        password: 'password123'
      };

      const response = await request(app)
        .post('/api/users/register')
        .send(userData);

      expect(response.status).toBe(201);

      // --- FINAL FIX ---
      // 1. Check that the mock function was called at all.
      expect(generateToken).toHaveBeenCalled();
      // 2. Check that the STRING VALUE of the first argument it received matches the ID.
      // This correctly compares the ObjectId's value without a strict type check.
      expect(String(generateToken.mock.calls[0][0])).toEqual(response.body._id);
      
      expect(response.body.token).toBe(`mock-jwt-token-for-${response.body._id}`);
    });
  });
});
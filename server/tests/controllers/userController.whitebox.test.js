import { describe, test, expect, beforeEach, jest } from '@jest/globals';

// Use the modern ESM-compatible mock function
jest.unstable_mockModule('../../utils/generateToken.js', () => ({
  generateToken: jest.fn(() => 'mock-jwt-token'),
}));

// Dynamically import the modules AFTER the mock is defined
const { registerUser, registerAdmin } = await import('../../controllers/userController.js');
const { User } = await import('../../models/User.js');
const { generateToken } = await import('../../utils/generateToken.js');

describe('White-Box Testing: Registration Logic - Basis Path Testing', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      body: {}
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn(); // Mock the next function
    
    // Clear all mocks
    jest.clearAllMocks();
  });

  describe('registerUser Function - Basis Path Analysis', () => {
    test('Path 1: Missing required fields - should call next with 400 error', async () => {
      req.body = { name: '', email: '', password: '' };
      
      await registerUser(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).toHaveBeenCalledWith(expect.any(Error));
      // Check the actual error message passed to next()
      expect(next.mock.calls[0][0].message).toBe('Name, email and password are required');
    });

    test('Path 2: User already exists - should call next with 400 error', async () => {
      const existingUser = { _id: 'someId', name: 'Existing User', email: 'existing@example.com' };
      const findOneSpy = jest.spyOn(User, 'findOne').mockResolvedValue(existingUser);

      req.body = {
        name: 'New User',
        email: 'existing@example.com',
        password: 'password123'
      };

      await registerUser(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).toHaveBeenCalledWith(expect.any(Error));
      expect(next.mock.calls[0][0].message).toBe('User already exists');
      
      findOneSpy.mockRestore();
    });

    test('Path 3: Successful user registration - should return 201 with user data', async () => {
      const findOneSpy = jest.spyOn(User, 'findOne').mockResolvedValue(null);
      const newUser = {
        _id: 'mock-user-id',
        name: 'Test User',
        email: 'test@example.com',
        isAdmin: false
      };
      const createSpy = jest.spyOn(User, 'create').mockResolvedValue(newUser);

      req.body = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      };

      await registerUser(req, res, next);

      expect(findOneSpy).toHaveBeenCalledWith({ email: 'test@example.com' });
      expect(createSpy).toHaveBeenCalledWith({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      });
      expect(generateToken).toHaveBeenCalledWith('mock-user-id');
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        _id: 'mock-user-id',
        name: 'Test User',
        email: 'test@example.com',
        isAdmin: false,
        token: 'mock-jwt-token'
      });
      expect(next).not.toHaveBeenCalled(); // Ensure no error was passed

      findOneSpy.mockRestore();
      createSpy.mockRestore();
    });

    test('Edge Case: Database error during user creation - should call next with error', async () => {
      const findOneSpy = jest.spyOn(User, 'findOne').mockResolvedValue(null);
      const dbError = new Error('Database connection failed');
      const createSpy = jest.spyOn(User, 'create').mockRejectedValue(dbError);

      req.body = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      };

      await registerUser(req, res, next);
      
      expect(next).toHaveBeenCalledWith(dbError);

      findOneSpy.mockRestore();
      createSpy.mockRestore();
    });
  });

  describe('registerAdmin Function - Basis Path Analysis', () => {
    beforeEach(() => {
      // Mock environment variable for admin invite code
      process.env.ADMIN_INVITE_CODE = 'test-admin-code';
    });

    test('Path 1: Invalid or missing invite code - should call next with 403 error', async () => {
      req.body = {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        inviteCode: 'wrong-code'
      };

      await registerAdmin(req, res, next);
      
      expect(res.status).toHaveBeenCalledWith(403);
      expect(next).toHaveBeenCalledWith(expect.any(Error));
      expect(next.mock.calls[0][0].message).toBe('Invalid admin invite code');
    });

    test('Path 2: Missing required fields after valid invite code - should call next with 400 error', async () => {
      req.body = {
        name: '',
        email: 'admin@example.com',
        password: 'password123',
        inviteCode: 'test-admin-code'
      };

      await registerAdmin(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).toHaveBeenCalledWith(expect.any(Error));
      expect(next.mock.calls[0][0].message).toBe('Name, email and password are required');
    });

    test('Path 3: User already exists with valid invite code - should call next with 400 error', async () => {
      const existingUser = { _id: 'someId', name: 'Existing Admin', email: 'existing@example.com' };
      const findOneSpy = jest.spyOn(User, 'findOne').mockResolvedValue(existingUser);

      req.body = {
        name: 'New Admin',
        email: 'existing@example.com',
        password: 'password123',
        inviteCode: 'test-admin-code'
      };

      await registerAdmin(req, res, next);

      expect(res.status).toHaveBeenCalledWith(400);
      expect(next).toHaveBeenCalledWith(expect.any(Error));
      expect(next.mock.calls[0][0].message).toBe('User already exists');

      findOneSpy.mockRestore();
    });

    test('Path 4: Successful admin registration - should return 201 with admin user data', async () => {
      const findOneSpy = jest.spyOn(User, 'findOne').mockResolvedValue(null);
      const newAdminUser = {
        _id: 'mock-admin-id',
        name: 'Admin User',
        email: 'admin@example.com',
        isAdmin: true
      };
      const createSpy = jest.spyOn(User, 'create').mockResolvedValue(newAdminUser);

      req.body = {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        inviteCode: 'test-admin-code'
      };

      await registerAdmin(req, res, next);

      expect(findOneSpy).toHaveBeenCalledWith({ email: 'admin@example.com' });
      expect(createSpy).toHaveBeenCalledWith({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        isAdmin: true
      });
      expect(generateToken).toHaveBeenCalledWith('mock-admin-id');
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith({
        _id: 'mock-admin-id',
        name: 'Admin User',
        email: 'admin@example.com',
        isAdmin: true,
        token: 'mock-jwt-token'
      });
      expect(next).not.toHaveBeenCalled();

      findOneSpy.mockRestore();
      createSpy.mockRestore();
    });
  });
});



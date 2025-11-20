import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import UserModel from '../src/models/userModel.js';

// Mock the mongoose connection
jest.mock('mongoose', () => {
  const actualMongoose = jest.requireActual('mongoose');
  return {
    ...actualMongoose,
    connect: jest.fn(),
  };
});

describe('UserModel', () => {
  // Mock user data
  const mockUserData = {
    name: 'Test User',
    email: 'test@example.com',
    password: 'password123'
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('User Schema Validation', () => {
    it('should require name field', () => {
      const user = new UserModel({ 
        email: mockUserData.email, 
        password: mockUserData.password 
      });
      
      const validation = user.validateSync();
      expect(validation.errors.name).toBeDefined();
      expect(validation.errors.name.message).toBe('Please provide your name');
    });

    it('should require email field', () => {
      const user = new UserModel({ 
        name: mockUserData.name, 
        password: mockUserData.password 
      });
      
      const validation = user.validateSync();
      expect(validation.errors.email).toBeDefined();
      expect(validation.errors.email.message).toBe('Please provide tour email address');
    });

    it('should require password field', () => {
      const user = new UserModel({ 
        name: mockUserData.name, 
        email: mockUserData.email 
      });
      
      const validation = user.validateSync();
      expect(validation.errors.password).toBeDefined();
      expect(validation.errors.password.message).toBe('Please provide your password');
    });

    it('should validate email format', () => {
      const user = new UserModel({ 
        name: mockUserData.name, 
        email: 'invalid-email', 
        password: mockUserData.password 
      });
      
      const validation = user.validateSync();
      expect(validation.errors.email).toBeDefined();
    });

    it('should require password to be at least 6 characters', () => {
      const user = new UserModel({ 
        name: mockUserData.name, 
        email: mockUserData.email, 
        password: '12345' // Less than 6 characters
      });
      
      const validation = user.validateSync();
      expect(validation.errors.password).toBeDefined();
    });
  });

  describe('Password Hashing Middleware', () => {
    it('should hash password before saving new user', async () => {
      // Mock bcrypt functions
      const mockSalt = 'mockSalt';
      const mockHashedPassword = 'hashedPassword123';
      
      jest.spyOn(bcrypt, 'genSalt').mockResolvedValue(mockSalt);
      jest.spyOn(bcrypt, 'hash').mockResolvedValue(mockHashedPassword);

      const user = new UserModel(mockUserData);
      await user.save();

      expect(bcrypt.genSalt).toHaveBeenCalledWith(12);
      expect(bcrypt.hash).toHaveBeenCalledWith(mockUserData.password, mockSalt);
      expect(user.password).toBe(mockHashedPassword);
    });

    it('should not hash password if not new user', async () => {
      const mockSalt = 'mockSalt';
      const mockHashedPassword = 'hashedPassword123';
      
      jest.spyOn(bcrypt, 'genSalt').mockResolvedValue(mockSalt);
      jest.spyOn(bcrypt, 'hash').mockResolvedValue(mockHashedPassword);

      const user = new UserModel(mockUserData);
      // Simulate existing user
      user.isNew = false;
      
      await user.save();

      expect(bcrypt.genSalt).not.toHaveBeenCalled();
      expect(bcrypt.hash).not.toHaveBeenCalled();
    });
  });
});
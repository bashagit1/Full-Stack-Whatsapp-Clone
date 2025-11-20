import { signInSchema, signUpSchema } from '../utils/validation';
import * as yup from 'yup';

describe('Validation Schemas', () => {
  describe('signInSchema', () => {
    it('should validate correct sign in data', async () => {
      const validData = {
        email: 'test@example.com',
        password: 'password123'
      };

      await expect(signInSchema.validate(validData)).resolves.not.toThrow();
    });

    it('should reject invalid email format', async () => {
      const invalidData = {
        email: 'invalid-email',
        password: 'password123'
      };

      await expect(signInSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject empty email', async () => {
      const invalidData = {
        email: '',
        password: 'password123'
      };

      await expect(signInSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject short password', async () => {
      const invalidData = {
        email: 'test@example.com',
        password: '123' // Too short
      };

      await expect(signInSchema.validate(invalidData)).rejects.toThrow();
    });
  });

  describe('signUpSchema', () => {
    it('should validate correct sign up data', async () => {
      const validData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      };

      await expect(signUpSchema.validate(validData)).resolves.not.toThrow();
    });

    it('should reject when passwords do not match', async () => {
      const invalidData = {
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'differentPassword'
      };

      await expect(signUpSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject empty name', async () => {
      const invalidData = {
        name: '',
        email: 'test@example.com',
        password: 'password123',
        confirmPassword: 'password123'
      };

      await expect(signUpSchema.validate(invalidData)).rejects.toThrow();
    });

    it('should reject invalid email', async () => {
      const invalidData = {
        name: 'Test User',
        email: 'invalid-email',
        password: 'password123',
        confirmPassword: 'password123'
      };

      await expect(signUpSchema.validate(invalidData)).rejects.toThrow();
    });
  });
});
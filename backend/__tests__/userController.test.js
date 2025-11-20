import { searchUsers } from '../src/controllers/user.controller.js';
import { searchUsers as searchUsersService } from '../src/services/user.service.js';
import createHttpError from 'http-errors';
import logger from '../src/configs/logger.config.js';

// Mock the service and logger
jest.mock('../src/services/user.service.js', () => ({
  searchUsers: jest.fn()
}));

jest.mock('../src/configs/logger.config.js', () => ({
  error: jest.fn(),
  info: jest.fn(),
  warn: jest.fn()
}));

describe('UserController', () => {
  let req, res, next;

  beforeEach(() => {
    req = {
      query: {},
      user: { userId: '12345' }
    };
    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
    next = jest.fn();

    jest.clearAllMocks();
  });

  describe('searchUsers', () => {
    it('should return users when search keyword is provided', async () => {
      req.query.search = 'john';
      const mockUsers = [
        { _id: '67890', name: 'John Doe', email: 'john@example.com' }
      ];
      
      searchUsersService.mockResolvedValue(mockUsers);

      await searchUsers(req, res, next);

      expect(searchUsersService).toHaveBeenCalledWith('john', '12345');
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.json).toHaveBeenCalledWith(mockUsers);
      expect(next).not.toHaveBeenCalled();
    });

    it('should call next with error when search keyword is missing', async () => {
      // No search query provided
      await searchUsers(req, res, next);

      expect(logger.error).toHaveBeenCalledWith('Please add a search query first');
      expect(next).toHaveBeenCalledWith(
        createHttpError.BadRequest('Oops...Something went wrong !')
      );
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });

    it('should call next with error when service throws an error', async () => {
      req.query.search = 'john';
      const mockError = new Error('Service error');
      searchUsersService.mockRejectedValue(mockError);

      await searchUsers(req, res, next);

      expect(next).toHaveBeenCalledWith(mockError);
      expect(res.status).not.toHaveBeenCalled();
      expect(res.json).not.toHaveBeenCalled();
    });
  });
});
import createHttpError from 'http-errors';
import { UserModel } from '../src/models/index.js';
import { findUser, searchUsers } from '../src/services/user.service.js';

// Mock the UserModel
jest.mock('../src/models/index.js', () => ({
  UserModel: {
    findById: jest.fn(),
    find: jest.fn()
  }
}));

describe('UserService', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('findUser', () => {
    it('should return user when user exists', async () => {
      const mockUserId = '12345';
      const mockUser = {
        _id: mockUserId,
        name: 'Test User',
        email: 'test@example.com'
      };

      UserModel.findById.mockResolvedValue(mockUser);

      const result = await findUser(mockUserId);

      expect(UserModel.findById).toHaveBeenCalledWith(mockUserId);
      expect(result).toEqual(mockUser);
    });

    it('should throw BadRequest error when user does not exist', async () => {
      const mockUserId = '12345';
      UserModel.findById.mockResolvedValue(null);

      await expect(findUser(mockUserId)).rejects.toThrow(
        createHttpError.BadRequest('Please fill all fields.')
      );
    });
  });

  describe('searchUsers', () => {
    it('should return users matching the search keyword', async () => {
      const keyword = 'john';
      const userId = '12345';
      const mockUsers = [
        {
          _id: '67890',
          name: 'John Doe',
          email: 'john@example.com'
        },
        {
          _id: '11111',
          name: 'Johnny Smith',
          email: 'johnny@example.com'
        }
      ];

      // Mock the find chain
      const mockQuery = {
        find: jest.fn().mockResolvedValue(mockUsers)
      };
      UserModel.find.mockReturnValue(mockQuery);

      const result = await searchUsers(keyword, userId);

      expect(UserModel.find).toHaveBeenCalledWith({
        $or: [
          { name: { $regex: keyword, $options: 'i' } },
          { email: { $regex: keyword, $options: 'i' } }
        ]
      });
      expect(mockQuery.find).toHaveBeenCalledWith({
        _id: { $ne: userId }
      });
      expect(result).toEqual(mockUsers);
    });

    it('should return empty array when no users match', async () => {
      const keyword = 'nonexistent';
      const userId = '12345';
      const mockUsers = [];

      const mockQuery = {
        find: jest.fn().mockResolvedValue(mockUsers)
      };
      UserModel.find.mockReturnValue(mockQuery);

      const result = await searchUsers(keyword, userId);

      expect(result).toEqual([]);
    });
  });
});
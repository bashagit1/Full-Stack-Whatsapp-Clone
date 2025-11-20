// Setup for backend tests
process.env.NODE_ENV = 'test';

// Mock MongoDB connection for tests
jest.mock('mongoose', () => {
  const actualMongoose = jest.requireActual('mongoose');
  return {
    ...actualMongoose,
    connect: jest.fn().mockResolvedValue({}),
    model: jest.fn((name, schema) => {
      // Return a mock model with basic methods
      return {
        findById: jest.fn(),
        find: jest.fn(),
        findOne: jest.fn(),
        create: jest.fn(),
        updateOne: jest.fn(),
        deleteOne: jest.fn(),
        // Add other methods as needed
      };
    }),
  };
});
export default {
  testEnvironment: 'node',
  roots: ['<rootDir>/__tests__'],
  testMatch: ['**/__tests__/**/*.test.js'],
  setupFilesAfterEnv: ['<rootDir>/__tests__/setupTests.js'],
  collectCoverageFrom: [
    'src/**/*.js',
    '!src/index.js', // exclude main entry point
    '!src/configs/**', // exclude config files
  ],
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'html'],
  transform: {},
  moduleFileExtensions: ['js', 'json', 'node'],
  testTimeout: 30000,
};
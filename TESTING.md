# Testing Suite for WhatsApp Clone

This project includes a comprehensive testing suite for both the frontend and backend components.

## Backend Tests

Backend tests are located in `/backend/__tests__/` and include:

- **Model Tests**: Unit tests for Mongoose models (e.g., user model validation and middleware)
- **Service Tests**: Unit tests for business logic services (e.g., user services)
- **Controller Tests**: Unit tests for API controllers (e.g., user controllers)

### Running Backend Tests

```bash
cd backend
npm test
# or for watch mode
npm run test:watch
```

## Frontend Tests

Frontend tests are located in `/frontend/src/__tests__/` and include:

- **Component Tests**: Tests for React components using React Testing Library
- **Utility Tests**: Tests for utility functions
- **Redux Tests**: Tests for Redux store and reducers
- **Validation Tests**: Tests for form validation schemas

### Running Frontend Tests

```bash
cd frontend
npm test
```

## Test Structure

### Backend Test Files:
- `userModel.test.js` - Tests for user model schema and validation
- `userService.test.js` - Tests for user service functions
- `userController.test.js` - Tests for user controller functions

### Frontend Test Files:
- `LoginForm.test.jsx` - Tests for login form component
- `validation.test.js` - Tests for validation schemas
- `stringUtils.test.js` - Tests for string utility functions
- `userSlice.test.js` - Tests for Redux user slice
- `setupTests.js` - Test setup and configuration

## Test Coverage

The testing suite covers:

- Input validation
- Error handling
- Business logic
- Component rendering
- User interactions
- State management
- API interactions (via mocking)

## Technologies Used

- **Jest**: JavaScript testing framework
- **React Testing Library**: For React component testing
- **Supertest**: For API endpoint testing (backend)
- **Mocking**: For external dependencies and API calls
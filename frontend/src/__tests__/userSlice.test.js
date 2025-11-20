import userReducer, { 
  loginUser, 
  logoutUser, 
  registerUser, 
  initialState 
} from '../features/userSlice';

// Mock the API calls
jest.mock('../services/api', () => ({
  login: jest.fn(),
  register: jest.fn(),
  logout: jest.fn()
}));

describe('User Slice', () => {
  describe('Initial State', () => {
    it('should have correct initial state', () => {
      const result = userReducer(undefined, { type: 'unknown' });
      
      expect(result).toEqual(initialState);
    });
  });

  describe('loginUser reducer', () => {
    it('should handle login pending state', () => {
      const action = { type: loginUser.pending };
      const state = userReducer(initialState, action);
      
      expect(state.status).toBe('loading');
      expect(state.error).toBeNull();
    });

    it('should handle login fulfilled state with user data', () => {
      const mockUser = {
        id: '123',
        name: 'Test User',
        email: 'test@example.com'
      };
      
      const action = {
        type: loginUser.fulfilled,
        payload: { user: mockUser }
      };
      
      const state = userReducer(initialState, action);
      
      expect(state.status).toBe('succeeded');
      expect(state.error).toBeNull();
      expect(state.currentUser).toEqual(mockUser);
    });

    it('should handle login rejected state with error', () => {
      const mockError = 'Invalid credentials';
      
      const action = {
        type: loginUser.rejected,
        error: { message: mockError }
      };
      
      const state = userReducer(initialState, action);
      
      expect(state.status).toBe('failed');
      expect(state.error).toBe(mockError);
    });
  });

  describe('registerUser reducer', () => {
    it('should handle register pending state', () => {
      const action = { type: registerUser.pending };
      const state = userReducer(initialState, action);
      
      expect(state.status).toBe('loading');
      expect(state.error).toBeNull();
    });

    it('should handle register fulfilled state', () => {
      const mockUser = {
        id: '123',
        name: 'New User',
        email: 'newuser@example.com'
      };
      
      const action = {
        type: registerUser.fulfilled,
        payload: { user: mockUser }
      };
      
      const state = userReducer(initialState, action);
      
      expect(state.status).toBe('succeeded');
      expect(state.currentUser).toEqual(mockUser);
    });
  });

  describe('logoutUser reducer', () => {
    it('should reset user state on logout', () => {
      // Start with a logged-in state
      const loggedInState = {
        ...initialState,
        currentUser: { id: '123', name: 'Test User' },
        status: 'succeeded'
      };
      
      const action = { type: logoutUser.fulfilled };
      const state = userReducer(loggedInState, action);
      
      expect(state.currentUser).toBeNull();
      expect(state.status).toBe('idle');
    });
  });
});
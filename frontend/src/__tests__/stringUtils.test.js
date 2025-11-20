import { capitalize } from '../utils/string';

describe('String Utilities', () => {
  describe('capitalize', () => {
    it('should capitalize the first letter and make the rest lowercase', () => {
      const result = capitalize('hELLo');
      
      expect(result).toBe('Hello');
    });

    it('should handle single character', () => {
      const result = capitalize('a');
      
      expect(result).toBe('A');
    });

    it('should handle already capitalized string', () => {
      const result = capitalize('Hello');
      
      expect(result).toBe('Hello');
    });

    it('should handle empty string', () => {
      const result = capitalize('');
      
      expect(result).toBe('');
    });

    it('should handle string with only one character uppercase', () => {
      const result = capitalize('A');
      
      expect(result).toBe('A');
    });
  });
});
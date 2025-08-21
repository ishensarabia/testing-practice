const reverseString = require('../src/reverseString');

describe('reverseString', () => {
  test('reverses a simple string', () => {
    expect(reverseString('hello')).toBe('olleh');
  });

  test('reverses a string with spaces', () => {
    expect(reverseString('hello world')).toBe('dlrow olleh');
  });

  test('works with empty string', () => {
    expect(reverseString('')).toBe('');
  });

  test('works with palindromes', () => {
    expect(reverseString('racecar')).toBe('racecar');
  });

  test('throws TypeError if input is not a string', () => {
    expect(() => reverseString(123)).toThrow(TypeError);
    expect(() => reverseString(null)).toThrow(TypeError);
    expect(() => reverseString(undefined)).toThrow(TypeError);
  });
});

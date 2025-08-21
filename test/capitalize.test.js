const capitalize = require('../src/capitalize');

describe('capitalize', () => {
  test('capitalizes the first letter of a word', () => {
    expect(capitalize('hello')).toBe('Hello');
  });

  test('works with already capitalized words', () => {
    expect(capitalize('World')).toBe('World');
  });

  test('works with single letter', () => {
    expect(capitalize('a')).toBe('A');
  });

  test('works with empty string', () => {
    expect(capitalize('')).toBe('');
  });

  test('throws TypeError if input is not a string', () => {
    expect(() => capitalize(123)).toThrow(TypeError);
    expect(() => capitalize(null)).toThrow(TypeError);
    expect(() => capitalize(undefined)).toThrow(TypeError);
  });
});

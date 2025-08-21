const caesarCipher = require('../src/caesarCipher');

describe('caesarCipher', () => {
  test('shifts letters by the given value', () => {
    expect(caesarCipher('abc', 1)).toBe('bcd');
  });

  test('wraps from z to a', () => {
    expect(caesarCipher('xyz', 1)).toBe('yza');
  });

  test('maintains case', () => {
    expect(caesarCipher('Hello', 1)).toBe('Ifmmp');
  });

  test('keeps non-alphabetic characters unchanged', () => {
    expect(caesarCipher('Hello, World!', 1)).toBe('Ifmmp, Xpsme!');
  });

  test('works with large shift values', () => {
    expect(caesarCipher('abc', 27)).toBe('bcd'); // 27 is equivalent to 1
  });

  test('works with negative shift values', () => {
    expect(caesarCipher('bcd', -1)).toBe('abc');
  });

  test('throws TypeError if first argument is not a string', () => {
    expect(() => caesarCipher(123, 1)).toThrow(TypeError);
    expect(() => caesarCipher(null, 1)).toThrow(TypeError);
    expect(() => caesarCipher(undefined, 1)).toThrow(TypeError);
  });

  test('throws TypeError if second argument is not a number', () => {
    expect(() => caesarCipher('abc', '1')).toThrow(TypeError);
    expect(() => caesarCipher('abc', null)).toThrow(TypeError);
    expect(() => caesarCipher('abc', undefined)).toThrow(TypeError);
  });
});

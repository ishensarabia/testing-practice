const analyzeArray = require('../src/analyzeArray');

describe('analyzeArray', () => {
  test('analyzes an array of numbers correctly', () => {
    const result = analyzeArray([1, 8, 3, 4, 2, 6]);
    expect(result).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6
    });
  });

  test('works with array of one number', () => {
    const result = analyzeArray([5]);
    expect(result).toEqual({
      average: 5,
      min: 5,
      max: 5,
      length: 1
    });
  });

  test('works with negative numbers', () => {
    const result = analyzeArray([-1, -5, 0, 2]);
    expect(result).toEqual({
      average: -1,
      min: -5,
      max: 2,
      length: 4
    });
  });

  test('throws TypeError if input is not an array', () => {
    expect(() => analyzeArray('not an array')).toThrow(TypeError);
    expect(() => analyzeArray(123)).toThrow(TypeError);
    expect(() => analyzeArray(null)).toThrow(TypeError);
    expect(() => analyzeArray(undefined)).toThrow(TypeError);
  });
});

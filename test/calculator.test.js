const calculator = require('../src/calculator');

describe('calculator', () => {
  describe('add', () => {
    test('adds two positive numbers', () => {
      expect(calculator.add(2, 3)).toBe(5);
    });

    test('adds negative numbers', () => {
      expect(calculator.add(-1, -2)).toBe(-3);
    });

    test('adds zero', () => {
      expect(calculator.add(5, 0)).toBe(5);
    });
  });

  describe('subtract', () => {
    test('subtracts two positive numbers', () => {
      expect(calculator.subtract(5, 3)).toBe(2);
    });

    test('subtracts negative numbers', () => {
      expect(calculator.subtract(-1, -2)).toBe(1);
    });

    test('subtracts zero', () => {
      expect(calculator.subtract(5, 0)).toBe(5);
    });
  });

  describe('multiply', () => {
    test('multiplies two positive numbers', () => {
      expect(calculator.multiply(2, 3)).toBe(6);
    });

    test('multiplies by zero', () => {
      expect(calculator.multiply(5, 0)).toBe(0);
    });

    test('multiplies negative numbers', () => {
      expect(calculator.multiply(-2, 3)).toBe(-6);
      expect(calculator.multiply(-2, -3)).toBe(6);
    });
  });

  describe('divide', () => {
    test('divides two positive numbers', () => {
      expect(calculator.divide(6, 2)).toBe(3);
    });

    test('divides negative numbers', () => {
      expect(calculator.divide(-6, 2)).toBe(-3);
      expect(calculator.divide(-6, -2)).toBe(3);
    });

    test('returns Infinity when dividing by zero', () => {
      expect(calculator.divide(5, 0)).toBe(Infinity);
    });
  });
});

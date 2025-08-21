function caesarCipher(string, value) {
  if (typeof string !== 'string') {
    throw new TypeError('Expected a string');
  }
  if (typeof value !== 'number') {
    throw new TypeError('Expected a number');
  }

  return string.split('').map(char => {
    if (char.match(/[a-z]/i)) {
      const code = char.charCodeAt(0);
      const base = code >= 65 && code <= 90 ? 65 : 97;
      return String.fromCharCode(((code - base + value) % 26) + base);
    }
    return char;
  }).join('');
}

module.exports = caesarCipher;
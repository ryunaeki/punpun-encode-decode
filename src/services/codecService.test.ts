import { describe, expect, it } from 'vitest';
import { calculateByteMetrics, decodeUrl, encodeUrl } from './codecService';

describe('codecService', () => {
  it('encodes and decodes UTF-8 URL strings', () => {
    const input = 'こんにちは world';
    const encoded = encodeUrl(input, 'UTF-8');

    expect(encoded).toBe('%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF%20world');
    expect(decodeUrl(encoded, 'UTF-8')).toBe(input);
  });

  it('encodes UTF-8 using complete Unicode code points', () => {
    const input = 'hello \u{1F600}\u3042';
    const encoded = encodeUrl(input, 'UTF-8');

    expect(encoded).toBe('hello%20%F0%9F%98%80%E3%81%82');
    expect(decodeUrl(encoded, 'UTF-8')).toBe(input);
  });

  it('percent-encodes every UTF-16 byte to preserve byte boundaries', () => {
    const input = 'A\u3042';
    const encoded = encodeUrl(input, 'UTF-16');

    expect(encoded).toBe('%00%41%30%42');
    expect(decodeUrl(encoded, 'UTF-16')).toBe(input);
  });

  it('encodes Shift-JIS URL strings', () => {
    expect(encodeUrl('あ', 'Shift-JIS')).toBe('%82%A0');
    expect(decodeUrl('%82%A0', 'Shift-JIS')).toBe('あ');
  });

  it('throws when percent escape is invalid', () => {
    expect(() => decodeUrl('%E3%81%ZZ', 'UTF-8')).toThrow('不正な%表記');
  });

  it('calculates character and byte metrics', () => {
    expect(calculateByteMetrics('Aあ')).toEqual({
      characters: 2,
      utf8Bytes: 4,
      utf16Bytes: 4,
      shiftJisBytes: 3,
    });
  });
});

import { describe, expect, it } from 'vitest';
import { calculateByteMetrics, decodeUrl, encodeUrl } from './codecService';

describe('codecService', () => {
  it('encodes and decodes UTF-8 URL strings', () => {
    const input = 'こんにちは world';
    const encoded = encodeUrl(input, 'UTF-8');

    expect(encoded).toBe('%E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF%20world');
    expect(decodeUrl(encoded, 'UTF-8')).toBe(input);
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

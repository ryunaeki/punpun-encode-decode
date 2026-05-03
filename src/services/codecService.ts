import * as Encoding from 'encoding-japanese';
import type { ByteMetrics, CharacterEncoding } from '../types';

type LibraryEncoding = 'UTF8' | 'UTF16' | 'SJIS' | 'EUCJP';

const encodingMap: Record<CharacterEncoding, LibraryEncoding> = {
  'UTF-8': 'UTF8',
  'UTF-16': 'UTF16',
  'Shift-JIS': 'SJIS',
  'EUC-JP': 'EUCJP',
};

const hexByte = (value: number): string => `%${value.toString(16).toUpperCase().padStart(2, '0')}`;

const toBytes = (input: string, encoding: CharacterEncoding): number[] => {
  const unicodeCodes = Encoding.stringToCode(input);
  return Encoding.convert(unicodeCodes, {
    from: 'UNICODE',
    to: encodingMap[encoding],
    type: 'array',
  });
};

const fromBytes = (bytes: number[], encoding: CharacterEncoding): string => {
  const unicodeCodes = Encoding.convert(bytes, {
    from: encodingMap[encoding],
    to: 'UNICODE',
    type: 'array',
  });

  return Encoding.codeToString(unicodeCodes);
};

const isUnreservedByte = (byte: number): boolean =>
  (byte >= 0x41 && byte <= 0x5a) ||
  (byte >= 0x61 && byte <= 0x7a) ||
  (byte >= 0x30 && byte <= 0x39) ||
  byte === 0x2d ||
  byte === 0x2e ||
  byte === 0x5f ||
  byte === 0x7e;

export const encodeUrl = (input: string, encoding: CharacterEncoding): string =>
  toBytes(input, encoding)
    .map((byte) => (isUnreservedByte(byte) ? String.fromCharCode(byte) : hexByte(byte)))
    .join('');

export const decodeUrl = (input: string, encoding: CharacterEncoding): string => {
  const bytes: number[] = [];

  for (let index = 0; index < input.length; index += 1) {
    const char = input[index];

    if (char === '%') {
      const hex = input.slice(index + 1, index + 3);
      if (!/^[0-9A-Fa-f]{2}$/.test(hex)) {
        throw new Error('URLエンコード文字列に不正な%表記があります。');
      }
      bytes.push(Number.parseInt(hex, 16));
      index += 2;
      continue;
    }

    bytes.push(...toBytes(char, encoding));
  }

  return fromBytes(bytes, encoding);
};

export const calculateByteMetrics = (input: string): ByteMetrics => ({
  characters: Array.from(input).length,
  utf8Bytes: toBytes(input, 'UTF-8').length,
  utf16Bytes: toBytes(input, 'UTF-16').length,
  shiftJisBytes: toBytes(input, 'Shift-JIS').length,
});

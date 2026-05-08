import * as Encoding from 'encoding-japanese';
import type { ByteMetrics, CharacterEncoding } from '../types';

type LibraryEncoding = 'UTF8' | 'UTF16' | 'SJIS' | 'EUCJP';

const encodingMap: Record<CharacterEncoding, LibraryEncoding> = {
  'UTF-8': 'UTF8',
  'UTF-16': 'UTF16',
  'Shift-JIS': 'SJIS',
  'EUC-JP': 'EUCJP',
};

const utf8Encoder = new globalThis.TextEncoder();
const utf8Decoder = new globalThis.TextDecoder('utf-8', { fatal: true });

const hexByte = (value: number): string => `%${value.toString(16).toUpperCase().padStart(2, '0')}`;

const toBytes = (input: string, encoding: CharacterEncoding): number[] => {
  if (encoding === 'UTF-8') {
    return Array.from(utf8Encoder.encode(input));
  }

  const unicodeCodes = Encoding.stringToCode(input);
  return Encoding.convert(unicodeCodes, {
    from: 'UNICODE',
    to: encodingMap[encoding],
    type: 'array',
  });
};

const fromBytes = (bytes: number[], encoding: CharacterEncoding): string => {
  if (encoding === 'UTF-8') {
    try {
      return utf8Decoder.decode(new Uint8Array(bytes));
    } catch (error: unknown) {
      throw new Error('UTF-8として正しくデコードできません。入力された%表記を確認してください。', {
        cause: error,
      });
    }
  }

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

const shouldKeepByteAsCharacter = (byte: number, encoding: CharacterEncoding): boolean =>
  encoding !== 'UTF-16' && isUnreservedByte(byte);

export const encodeUrl = (input: string, encoding: CharacterEncoding): string =>
  toBytes(input, encoding)
    .map((byte) => (shouldKeepByteAsCharacter(byte, encoding) ? String.fromCharCode(byte) : hexByte(byte)))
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

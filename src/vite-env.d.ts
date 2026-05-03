/// <reference types="vite/client" />

declare module 'encoding-japanese' {
  export type EncodingName = 'UTF8' | 'UTF16' | 'SJIS' | 'EUCJP' | 'UNICODE';

  export function stringToCode(value: string): number[];

  export function codeToString(value: number[]): string;

  export function convert(
    value: number[],
    options: {
      from: EncodingName;
      to: EncodingName;
      type?: 'array';
    },
  ): number[];
}

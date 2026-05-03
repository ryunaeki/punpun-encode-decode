export type CharacterEncoding = 'UTF-8' | 'UTF-16' | 'Shift-JIS' | 'EUC-JP';

export type CodecMode = 'encode' | 'decode';

export type StoredInputKey = 'url-encode-input' | 'url-decode-input';

export type TabId = 'url-encode' | 'url-decode' | 'text-count';

export interface ByteMetrics {
  characters: number;
  utf8Bytes: number;
  utf16Bytes: number;
  shiftJisBytes: number;
}

export interface AsyncState<T> {
  value: T;
  isLoading: boolean;
  error: string | null;
}

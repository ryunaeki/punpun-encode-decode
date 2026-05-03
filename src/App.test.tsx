import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { App } from './App';

const createIndexedDbMock = () => ({
  open: vi.fn(() => {
    const request = {
      result: {
        objectStoreNames: { contains: () => true },
        transaction: () => ({
          objectStore: () => ({
            get: () => {
              const getRequest = { result: { value: '' }, onsuccess: null as (() => void) | null };
              window.setTimeout(() => getRequest.onsuccess?.(), 0);
              return getRequest;
            },
            put: vi.fn(),
          }),
          oncomplete: null as (() => void) | null,
          onerror: null,
        }),
        close: vi.fn(),
      },
      onsuccess: null as (() => void) | null,
      onerror: null,
      onupgradeneeded: null,
    };

    window.setTimeout(() => request.onsuccess?.(), 0);
    window.setTimeout(() => {
      const transaction = request.result.transaction();
      transaction.oncomplete?.();
    }, 10);
    return request;
  }),
});

describe('App', () => {
  it('renders tabs and the initial tool', async () => {
    Object.defineProperty(window, 'indexedDB', {
      configurable: true,
      value: createIndexedDbMock(),
    });

    render(<App />);

    expect(screen.getByRole('tab', { name: 'URLエンコード' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'URLデコード' })).toBeInTheDocument();
    expect(screen.getByRole('tab', { name: '文字数チェック' })).toBeInTheDocument();
    expect(await screen.findByRole('heading', { name: 'URLエンコード' })).toBeInTheDocument();
  });
});

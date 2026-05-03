import { useEffect, useState } from 'react';
import { getStoredInput, saveStoredInput } from '../services/storageService';
import type { AsyncState, StoredInputKey } from '../types';

export const useStoredInput = (storageKey: StoredInputKey): AsyncState<string> & {
  setValue: (nextValue: string) => void;
} => {
  const [state, setState] = useState<AsyncState<string>>({
    value: '',
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    getStoredInput(storageKey)
      .then((value) => {
        if (isMounted) {
          setState({ value, isLoading: false, error: null });
        }
      })
      .catch((error: unknown) => {
        if (isMounted) {
          const message = error instanceof Error ? error.message : '保存データの読み込みに失敗しました。';
          setState({ value: '', isLoading: false, error: message });
        }
      });

    return () => {
      isMounted = false;
    };
  }, [storageKey]);

  useEffect(() => {
    if (state.isLoading || state.error !== null) {
      return;
    }

    const timeoutId = window.setTimeout(() => {
      saveStoredInput(storageKey, state.value).catch(() => {
        setState((current) => ({
          ...current,
          error: '入力内容の保存に失敗しました。',
        }));
      });
    }, 250);

    return () => window.clearTimeout(timeoutId);
  }, [state.error, state.isLoading, state.value, storageKey]);

  const setValue = (nextValue: string): void => {
    setState((current) => ({
      ...current,
      value: nextValue,
      error: current.error === '入力内容の保存に失敗しました。' ? null : current.error,
    }));
  };

  return {
    ...state,
    setValue,
  };
};

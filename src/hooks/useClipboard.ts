import { useState } from 'react';
import { copyToClipboard } from '../services/clipboardService';

interface ClipboardState {
  status: 'idle' | 'copied' | 'error';
  message: string | null;
  copy: (value: string) => Promise<void>;
}

export const useClipboard = (): ClipboardState => {
  const [status, setStatus] = useState<ClipboardState['status']>('idle');
  const [message, setMessage] = useState<string | null>(null);

  const copy = async (value: string): Promise<void> => {
    try {
      await copyToClipboard(value);
      setStatus('copied');
      setMessage('コピーしました。');
      window.setTimeout(() => {
        setStatus('idle');
        setMessage(null);
      }, 1600);
    } catch (error: unknown) {
      setStatus('error');
      setMessage(error instanceof Error ? error.message : 'コピーに失敗しました。');
    }
  };

  return { status, message, copy };
};

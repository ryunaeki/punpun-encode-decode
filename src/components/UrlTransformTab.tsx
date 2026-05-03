import { useMemo, useState } from 'react';
import { decodeUrl, encodeUrl } from '../services/codecService';
import { useClipboard } from '../hooks/useClipboard';
import { useStoredInput } from '../hooks/useStoredInput';
import type { CharacterEncoding, CodecMode, StoredInputKey } from '../types';
import { EncodingSelect } from './EncodingSelect';
import { Skeleton } from './Skeleton';

interface UrlTransformTabProps {
  mode: CodecMode;
  storageKey: StoredInputKey;
}

const labels: Record<CodecMode, { title: string; input: string; output: string; action: string }> = {
  encode: {
    title: 'URLエンコード',
    input: '変換前テキスト',
    output: 'エンコード結果',
    action: 'エンコード結果をコピー',
  },
  decode: {
    title: 'URLデコード',
    input: 'URLエンコード文字列',
    output: 'デコード結果',
    action: 'デコード結果をコピー',
  },
};

export const UrlTransformTab = ({ mode, storageKey }: UrlTransformTabProps) => {
  const [encoding, setEncoding] = useState<CharacterEncoding>('UTF-8');
  const storedInput = useStoredInput(storageKey);
  const clipboard = useClipboard();
  const text = labels[mode];

  const transformResult = useMemo(() => {
    try {
      const output =
        mode === 'encode' ? encodeUrl(storedInput.value, encoding) : decodeUrl(storedInput.value, encoding);
      return { output, error: null };
    } catch (error: unknown) {
      return {
        output: '',
        error: error instanceof Error ? error.message : '変換に失敗しました。',
      };
    }
  }, [encoding, mode, storedInput.value]);

  if (storedInput.isLoading) {
    return <Skeleton lines={5} />;
  }

  return (
    <section className="tool-panel" aria-labelledby={`${mode}-title`}>
      <div className="tool-panel__header">
        <div>
          <h2 id={`${mode}-title`}>{text.title}</h2>
          <p>入力はブラウザ内で処理され、サーバーへ送信されません。</p>
        </div>
        <EncodingSelect value={encoding} onChange={setEncoding} />
      </div>

      {storedInput.error ? <p className="alert alert--error">{storedInput.error}</p> : null}

      <label className="field field--stacked">
        <span className="field__label">{text.input}</span>
        <textarea
          className="textarea"
          value={storedInput.value}
          onChange={(event) => storedInput.setValue(event.target.value)}
          placeholder={mode === 'encode' ? '例: こんにちは world' : '例: %E3%81%93%E3%82%93%E3%81%AB%E3%81%A1%E3%81%AF'}
          rows={8}
        />
      </label>

      <div className="result-card">
        <div className="result-card__top">
          <span className="field__label">{text.output}</span>
          <button className="button" type="button" onClick={() => void clipboard.copy(transformResult.output)}>
            {text.action}
          </button>
        </div>
        {transformResult.error ? (
          <p className="alert alert--error">{transformResult.error}</p>
        ) : (
          <output className="output">{transformResult.output || '変換結果がここに表示されます。'}</output>
        )}
        {clipboard.message ? (
          <p className={`alert${clipboard.status === 'error' ? ' alert--error' : ' alert--success'}`}>
            {clipboard.message}
          </p>
        ) : null}
      </div>
    </section>
  );
};

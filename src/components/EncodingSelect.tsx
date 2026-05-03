import type { CharacterEncoding } from '../types';

const encodings: CharacterEncoding[] = ['UTF-8', 'UTF-16', 'Shift-JIS', 'EUC-JP'];

interface EncodingSelectProps {
  value: CharacterEncoding;
  onChange: (encoding: CharacterEncoding) => void;
}

export const EncodingSelect = ({ value, onChange }: EncodingSelectProps) => (
  <label className="field">
    <span className="field__label">文字コード</span>
    <select
      className="select"
      value={value}
      onChange={(event) => onChange(event.target.value as CharacterEncoding)}
    >
      {encodings.map((encoding) => (
        <option key={encoding} value={encoding}>
          {encoding}
        </option>
      ))}
    </select>
  </label>
);

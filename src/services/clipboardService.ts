export const copyToClipboard = async (value: string): Promise<void> => {
  if (!value) {
    throw new Error('コピーする文字列がありません。');
  }

  if (!navigator.clipboard?.writeText) {
    throw new Error('このブラウザではクリップボードコピーを利用できません。');
  }

  await navigator.clipboard.writeText(value);
};

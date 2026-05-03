import { useState } from 'react';
import { CharacterCountTab } from './components/CharacterCountTab';
import { Tabs } from './components/Tabs';
import { UrlTransformTab } from './components/UrlTransformTab';
import type { TabId } from './types';

const tabItems: Array<{ id: TabId; label: string }> = [
  { id: 'url-encode', label: 'URLエンコード' },
  { id: 'url-decode', label: 'URLデコード' },
  { id: 'text-count', label: '文字数チェック' },
];

export const App = () => {
  const [activeTab, setActiveTab] = useState<TabId>('url-encode');

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="hero__eyebrow">Client-side Encode Decode Tools</p>
        <h1>エンコード・デコードツール</h1>
        <p>
          URLエンコード、URLデコード、文字数とバイト数の確認をすべてブラウザ内で処理します。
        </p>
      </header>

      <div className="workspace">
        <Tabs activeTab={activeTab} items={tabItems} onChange={setActiveTab} />
        {activeTab === 'url-encode' ? (
          <UrlTransformTab mode="encode" storageKey="url-encode-input" />
        ) : null}
        {activeTab === 'url-decode' ? (
          <UrlTransformTab mode="decode" storageKey="url-decode-input" />
        ) : null}
        {activeTab === 'text-count' ? <CharacterCountTab /> : null}
      </div>
    </main>
  );
};

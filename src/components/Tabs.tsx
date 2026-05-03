import type { TabId } from '../types';

interface TabItem {
  id: TabId;
  label: string;
}

interface TabsProps {
  activeTab: TabId;
  items: TabItem[];
  onChange: (tabId: TabId) => void;
}

export const Tabs = ({ activeTab, items, onChange }: TabsProps) => (
  <div className="tabs" role="tablist" aria-label="機能タブ">
    {items.map((item) => (
      <button
        key={item.id}
        className={`tabs__button${activeTab === item.id ? ' tabs__button--active' : ''}`}
        type="button"
        role="tab"
        aria-selected={activeTab === item.id}
        onClick={() => onChange(item.id)}
      >
        {item.label}
      </button>
    ))}
  </div>
);

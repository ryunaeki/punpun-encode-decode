import type { StoredInputKey } from '../types';

const databaseName = 'encode-decode-tools';
const storeName = 'saved-inputs';
const databaseVersion = 1;

interface StoredInputRecord {
  key: StoredInputKey;
  value: string;
  updatedAt: string;
}

const openDatabase = (): Promise<IDBDatabase> =>
  new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      reject(new Error('このブラウザではindexedDBを利用できません。'));
      return;
    }

    const request = window.indexedDB.open(databaseName, databaseVersion);

    request.onupgradeneeded = () => {
      const database = request.result;
      if (!database.objectStoreNames.contains(storeName)) {
        database.createObjectStore(storeName, { keyPath: 'key' });
      }
    };

    request.onerror = () => reject(request.error ?? new Error('indexedDBの接続に失敗しました。'));
    request.onsuccess = () => resolve(request.result);
  });

export const getStoredInput = async (key: StoredInputKey): Promise<string> => {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const request = store.get(key);

    request.onerror = () => reject(request.error ?? new Error('保存データの読み込みに失敗しました。'));
    request.onsuccess = () => {
      const record = request.result as StoredInputRecord | undefined;
      resolve(record?.value ?? '');
    };
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => {
      database.close();
      reject(transaction.error ?? new Error('保存データの読み込みに失敗しました。'));
    };
  });
};

export const saveStoredInput = async (key: StoredInputKey, value: string): Promise<void> => {
  const database = await openDatabase();

  return new Promise((resolve, reject) => {
    const transaction = database.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    const record: StoredInputRecord = {
      key,
      value,
      updatedAt: new Date().toISOString(),
    };

    store.put(record);
    transaction.oncomplete = () => {
      database.close();
      resolve();
    };
    transaction.onerror = () => {
      database.close();
      reject(transaction.error ?? new Error('入力内容の保存に失敗しました。'));
    };
  });
};

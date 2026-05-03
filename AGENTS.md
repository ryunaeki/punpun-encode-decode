# AGENTS.md — React (TypeScript) + Cloudflare Pages / Windows / VSCode（UI/UX強化版）

---

## 0. 最重要原則（必須）

すべての実装は以下を満たすこと：

1. 再利用可能であること
2. 型安全であること（any禁止）
3. エラーハンドリングされていること
4. UI/UXが最適化されていること
5. 実装説明を出力すること

1つでも満たさない場合は未完了とする

---

## 1. 開発環境

- OS: Windows
- エディタ: VSCode
- Shell: PowerShell
- 言語: TypeScript（strict）
- フレームワーク: React（Function Components + Hooks）
- ビルド: Vite
- パッケージ管理: pnpm
- デプロイ: Cloudflare Pages

---

## 2. 実行コマンド（PowerShell）

```powershell
pnpm install
pnpm dev
pnpm build
pnpm preview
pnpm lint
pnpm test
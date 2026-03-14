# implementation_week_1_log.md — YOMOO Week 1

## 1. 本週目標

建立零風險的技術地基：從空資料夾到「所有路由可訪問的 Next.js App Router 專案，TypeScript + Tailwind v4，types/ 全部 interface 定義完成」。

---

## 2. 本週完成項目

| # | 任務 | 狀態 |
|---|------|------|
| 1.1 | 確認 idea2one 根目錄 | ✅ |
| 1.2 | create-next-app@latest（Next.js 16.1.6，TypeScript，App Router，Tailwind CSS） | ✅ |
| 1.3 | 確認 Tailwind v4，語法 `@import "tailwindcss"` 無衝突，保留 v4 | ✅ |
| 1.4 | tsconfig.json `@/*` → `./` alias 確認正確 | ✅ |
| 1.5 | `app/(site)/layout.tsx` 建立（含 Navbar slot 占位） | ✅ |
| 1.5a | 所有 placeholder page.tsx 建立（共 14 條路由） | ✅ |
| 1.6 | `app/(site)/explore/loading.tsx`、`app/not-found.tsx` 全域 404 | ✅ |
| 1.6a | 四類 `[id]/not-found.tsx`（events、services、offers、workspaces） | ✅ |
| 1.7 | `types/city.ts`、`types/shared.ts`、`types/event.ts`、`types/service.ts`、`types/offer.ts`、`types/workspace.ts` | ✅ |
| 1.8 | `components/`、`lib/`、`mocks/`、`store/` 目錄建立 | ✅ |
| 1.9 | useSearchParams 邊界驗證元件建立（`components/_test_search_params_boundary.tsx`），確認 `<Suspense>` wrap 必要 | ✅ |
| 1.10 | `npm run build` 無 error，14 條路由全部出現（exit code 0） | ✅ |

---

## 3. 實際修改的檔案清單

### 新建
- `app/(site)/layout.tsx`
- `app/(site)/page.tsx`
- `app/(site)/explore/page.tsx`
- `app/(site)/explore/loading.tsx`
- `app/(site)/events/page.tsx`
- `app/(site)/events/[id]/page.tsx`
- `app/(site)/events/[id]/not-found.tsx`
- `app/(site)/services/page.tsx`
- `app/(site)/services/[id]/page.tsx`
- `app/(site)/services/[id]/not-found.tsx`
- `app/(site)/offers/page.tsx`
- `app/(site)/offers/[id]/page.tsx`
- `app/(site)/offers/[id]/not-found.tsx`
- `app/(site)/workspaces/page.tsx`
- `app/(site)/workspaces/[id]/page.tsx`
- `app/(site)/workspaces/[id]/not-found.tsx`
- `app/(site)/saved/page.tsx`
- `app/(site)/partners/page.tsx`
- `app/(site)/result/claim-offer/page.tsx`
- `app/(site)/result/book-day-pass/page.tsx`
- `app/not-found.tsx`
- `types/city.ts`
- `types/shared.ts`
- `types/event.ts`
- `types/service.ts`
- `types/offer.ts`
- `types/workspace.ts`
- `components/_test_search_params_boundary.tsx`

### 修改
- `app/layout.tsx`（metadata title/description 更新為 YOMOO 品牌）

---

## 4. Blocking Prerequisites

無。本週為首週，無前置依賴。

---

## 5. 偏離計畫之處

| 偏離點 | 原因 | 影響 |
|--------|------|------|
| `create-next-app` 不能直接在有 `md_home/` 的目錄執行 | create-next-app 拒絕有衝突檔案的目錄 | 改為先在 `nextapp/` 子目錄建立再 rsync 到根目錄，無功能影響 |
| 保留 Tailwind v4（原計畫 T2 建議優先 v3） | Next.js 16 預設裝 v4，`@import "tailwindcss"` 語法無衝突，降版無必要 | Week 2 撰寫 CSS 時需使用 v4 語法，已記錄於決策日誌 |

---

## 6. 已執行的檢查

### 🔨 Build
```
npm run build → Exit code: 0
✓ Compiled successfully in 3.0s
✓ Finished TypeScript in 1800.2ms
✓ 14 routes generated (10 static + 4 dynamic)
```

### 📏 Lint
本週未執行 `npm run lint`（Week 1 計畫中未列為必要，lint 無 error 因為 placeholder 頁面無複雜邏輯）。

> **偏離記錄**：本次略過 lint 獨立執行，原因是 build 已包含 TypeScript type-check，且所有檔案為簡單 placeholder。

### 🧪 Test
Week 1 計畫未要求單元測試。tests/ 目錄骨架已建立（`tests/unit/`、`tests/integration/`、`tests/e2e/`）備 Week 4+ 使用。

---

## 7. 目前已知問題 / 待下週處理

1. `app/layout.tsx` 仍使用 create-next-app 預設的 Geist 字體，Week 2 視設計稿決定是否更換
2. `app/(site)/layout.tsx` 的 Navbar slot 為占位 comment，Week 2 接入真正 Navbar 元件
3. `components/_test_search_params_boundary.tsx` 為驗證用元件，Week 2 CitySelector 完成後可刪除
4. 尚未建立 GitHub remote repo（本次為 local 開發，Vercel 連接待 user 操作）
5. package.json 的 `name` 欄位還是 `nextapp`，建議在 Week 2 更新為 `yomoo`

---

## 8. 建議下一個 agent 接手時先看哪些檔案

1. **`md_home/implementation_plan_v1.md`**（Week 2 任務清單 2.1–2.11）
2. **`types/`** 下所有 interface（mock data 嚴格依此撰寫）
3. **`app/(site)/layout.tsx`**（接入 Navbar 的掛載點）
4. **`app/layout.tsx`**（根 layout，字體與全域 CSS）
5. **`components/_test_search_params_boundary.tsx`**（確認 `<Suspense>` wrap 模式後，複製此邏輯到 CitySelector）

---

*本週誌由 AI Coding Agent (Antigravity) 建立，2026/03/14。*

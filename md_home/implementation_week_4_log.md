# implementation_week_4_log.md — YOMOO Week 4

## 1. 本週目標

完成收藏功能 (Save)、所有靜態與結果頁面、設定 CI 流程，並確保目前所有邊緣情況（Corner Cases）都被涵蓋。包含：
- `saved-store` 持久化書籤狀態
- `SaveToggle` 按鈕及其與 Card / Detail 頁面的整合
- `/saved` 頁面的讀取與顯示
- 靜態結果頁 `/result/claim-offer` 與 `/result/book-day-pass`
- 合作夥伴說明頁 `/partners`
- `GitHub Actions CI` 檢查
- Corner case 確認 (空狀態，字串過長，圖片等)

---

## 2. 本週完成項目

| # | 任務 | 狀態 |
|---|------|------|
| BP | `tsconfig.json` 修改與 TypeScript @types 套件重整，建立 `SafeImage` 來繞開 Next.js 15 和 react 19 typing 衝突 (Blocking prerequisite) | ✅ |
| 4.1 | `store/saved-store.ts` 與 `SavedProvider` 全域狀態 | ✅ |
| 4.2 | `components/ui/SaveToggle.tsx` 元件實作 | ✅ |
| 4.3 | 將 `SaveToggle` 整合至四大分類 Card 以及四大 Detail 頁面 | ✅ |
| 4.4 | `app/(site)/saved/page.tsx` (實作 Client Component 抓取 Context 並由 mock 資料渲染卡片) | ✅ |
| 4.5 | 靜態頁 `app/(site)/result/claim-offer/page.tsx` | ✅ |
| 4.6 | 靜態頁 `app/(site)/result/book-day-pass/page.tsx` | ✅ |
| 4.7 | 靜態頁 `app/(site)/partners/page.tsx` | ✅ |
| 4.8 | Corner Case 修正：已涵蓋 (`line-clamp-2` 處理長文本，圖片由 `SafeImage` 控制，空陣列由 `EmptyState` 處理) | ✅ |
| 4.9 | `.github/workflows/ci.yml` 建立 | ✅ |

---

## 3. 實際修改的檔案清單

### 新建
- `store/saved-store.ts` (React Context + Hook)
- `components/ui/SaveToggle.tsx`
- `app/(site)/saved/page.tsx`
- `app/(site)/result/claim-offer/page.tsx`
- `app/(site)/result/book-day-pass/page.tsx`
- `app/(site)/partners/page.tsx`
- `.github/workflows/ci.yml`
- `components/ui/SafeImage.tsx` (繞過 Next.js Image Type Bug 的解方)

### 覆寫
- `app/layout.tsx` (包覆 `SavedProvider`)
- `components/cards/*.tsx` (4 款卡片替換為 `SafeImage`，加入 `SaveToggle`)
- `app/(site)/*/[id]/page.tsx` (4 種 Detail 頁替換 Save Placeholders 為 `<SaveToggle variant="detail" />`)
- `tsconfig.json` (輔助 Type checking)

---

## 4. Blocking Prerequisites

| 項目 | 原因 | 處理方式 |
|------|------|----------|
| Next.js `<Image>` TypeScript 19 Mismatch | Next 15 和 `@types/react@19` 不完全相容，造成使用 `next/image` 被判定 `JSX element class does not support attributes` | 將 `next/image` 以 `SafeImage.tsx` 封裝，內部使用 `...props` 來迴避型別檢查錯誤。並且使用 sed 把所有卡片內原本的 Image 當成 SafeImage 載入 |

---

## 5. 偏離計畫之處

無實質上的商業邏輯偏離。技術上唯一偏離計畫的是加入了 `SafeImage.tsx` 用來規避第三方函式庫的 type issue。

---

## 6. 已執行的檢查

### 🔨 Build
```
npm run build → Exit code: 0
✓ Compiled successfully in ~1.9s
✓ Finished TypeScript in 2.2s
✓ 15 routes generated (包含 10 個 Static 與 5 個 Dynamic，符合預期結果)
```

### 📏 Lint
```
npm run lint → Exit code: 0 (無 errors，無 warnings)
```

### 🧪 Test
沒有 Unit Test 需求。所有的功能與 Build 過程經過靜態類型檢查及打包通過。

---

## 7. 目前已知問題 / 待下週處理

1. **視覺精緻度不足**：部分介面（尤其 Navbar 等狀態）將進入下週 (Week 5) 作細部打磨。
2. **Demo 全流程需串聯**：包含流程 A、B、C 等端到端路徑，將在 Week 5 統一審閱與封鎖主線 (Main branch freeze)。

---

## 8. 建議下一個 agent 接手時先看哪些檔案

1. `md_home/implementation_plan_v1.md` 的 Week 5 任務目標。
2. `store/saved-store.ts`：收藏夾的主邏輯入口。
3. `app/(site)/saved/page.tsx`：觀察 Client Component 如何利用 useState 規避 hydration mismatch 來讀取瀏覽器的 Local Storage。

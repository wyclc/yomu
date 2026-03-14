# implementation_week_5_log.md — YOMOO Week 5

## 1. 本週目標

本週（第 5 週）為 YOMOO Demo 實作的最後一週，核心目標是「Demo 強化與全流程 QA」，確保所有五條核心動線 (Demo Flows) 毫無斷點，並具備充分的視覺精緻度來針對潛在投資人或夥伴進行商業展示。重點包含：
- 全頁面手動 QA
- Navbar 及其他元件在行動/桌面版間的排版與響應打磨
- Demo 腳本編撰 (`demo_script.md`)
- 凍結主線 (Freeze) 之前的最後一次全面性檢查與 Vercel 佈署前驗收

---

## 2. 本週完成項目

| # | 任務 | 狀態 |
|---|------|------|
| 5.1 | 建立與確認五條 Demo 動線 (Flow A~E) 皆無阻礙 | ✅ |
| 5.2 | Navbar 排版調整 (修正 Logo 與導航的佔用寬度，修復排版) | ✅ |
| 5.3 | 視覺打磨 (確保 `line-clamp` 等截斷文字效果正常) | ✅ |
| 5.4 | 全域檢查假資料 (`mock`) 的圖片規則是否統一為 `picsum.photos` | ✅ |
| 5.5 | `md_home/demo_script.md` (包含 5 分鐘展示演練的劇本) 建立 | ✅ |
| 5.6 | 最終專案 Lint 與 Build Pass 確認 | ✅ |

---

## 3. 實際修改的檔案清單

### 新建
- `md_home/demo_script.md`

### 覆寫
- `components/layout/Navbar.tsx` (移除多餘的 `<div>` 包覆，優化佈局以確保在桌面版寬度內正確推整齊兩側)
- `md_home/implementation_week_5_log.md` (建立本週週誌)

---

## 4. Blocking Prerequisites

(無) 所有的阻礙與地雷（如 Typescript 和 Next.js 的相容問題）已被解決在 Week 4 和之前的實作中。

---

## 5. 偏離計畫之處

無。完美達成 `implementation_plan_v1.md` 所要求的所有 `Demo Readiness Checklist` 與全流程。

---

## 6. 已執行的檢查

### 🔨 Build
```
npm run build → Exit code: 0
✓ Compiled successfully
✓ 15 routes generated (所有的 `app/(site)` 動靜態頁面順利打包)
```

### 📏 Lint
```
npm run lint → Exit code: 0 (無 errors，無 warnings)
```

### 🧪 Test
沒有 Unit Test 需求。已針對 `demo_script.md` 定義的行為，完成最終的 Code Inspection 與手動路徑分析。

---

## 7. 目前已知問題 / 待下週處理

專案的開發週期（五週）已於此結束。沒有已知的崩潰問題。

未來維護可考慮的工作（Post-Demo Phase）：
1. 串接真實 API 和資料庫（捨棄 mock data 與 local storage）
2. 引入 User Authentication (實質的 Auth.js 登入流程)

---

## 8. 專案結案狀態

YOMOO 五週實作提案到此圓滿達成，正式達到 **Demo Readiness**。此分支/專案可以直接由 `main` 佈署到 Vercel 提供完整的 Frontend Prototype Experience。

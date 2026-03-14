# implementation_week_3_log.md — YOMOO Week 3

## 1. 本週目標

完成四大分類列表頁與四類 Detail 頁，讓 demo flow C（進入分類、查看詳情）可完整跑通：
- EventCard / ServiceCard / OfferCard / WorkspaceCard 四種卡片元件
- EmptyState 通用空狀態元件
- Events / Services / Offers / Workspaces 四個分類列表頁（依城市篩選）
- 四類 Detail 頁（image / title / city / summary / key info / CTA / Save placeholder）
- 各 detail 路由 not-found.tsx 更新為有 back link 的正式 UI
- Sponsored badge 在 OfferCard / WorkspaceCard 中正確顯示

---

## 2. 本週完成項目

| # | 任務 | 狀態 |
|---|------|------|
| BP | `next.config.ts` 加入 picsum.photos remotePatterns（Blocking prerequisite） | ✅ |
| 3.1 | `components/cards/EventCard.tsx`（title / date / time / location / description / tags，next/image） | ✅ |
| 3.2 | `components/cards/ServiceCard.tsx`（name / serviceType / area / description / tags） | ✅ |
| 3.3 | `components/cards/OfferCard.tsx`（title / merchant / discount / validUntil / Sponsored badge） | ✅ |
| 3.4 | `components/cards/WorkspaceCard.tsx`（name / type / price / amenities(top 3) / Sponsored badge） | ✅ |
| 3.5 | `components/feedback/EmptyState.tsx`（通用空狀態，icon + title + description） | ✅ |
| 3.6 | `app/(site)/events/page.tsx`（Server Component，依 city searchParam 過濾，EventCard 列表或 EmptyState） | ✅ |
| 3.7 | `app/(site)/services/page.tsx`（同上，ServiceCard） | ✅ |
| 3.8 | `app/(site)/offers/page.tsx`（同上，OfferCard） | ✅ |
| 3.9 | `app/(site)/workspaces/page.tsx`（同上，WorkspaceCard） | ✅ |
| 3.10 | `app/(site)/events/[id]/page.tsx`（Server Component，notFound() on missing，image/title/city/key info/description/CTA + Save placeholder） | ✅ |
| 3.11 | `app/(site)/services/[id]/page.tsx`（同上，serviceType/area key info） | ✅ |
| 3.12 | `app/(site)/offers/[id]/page.tsx`（同上，Sponsored badge/discount/merchant/validUntil/condition，Claim Offer CTA → /result/claim-offer） | ✅ |
| 3.13 | `app/(site)/workspaces/[id]/page.tsx`（同上，type/price/amenities 全列，Book a Day Pass CTA → /result/book-day-pass） | ✅ |
| 3.14 | 四個 `[id]/not-found.tsx`（events/services/offers/workspaces）更新為帶 back link 正式 UI | ✅ |

---

## 3. 實際修改的檔案清單

### 新建
- `components/cards/EventCard.tsx`
- `components/cards/ServiceCard.tsx`
- `components/cards/OfferCard.tsx`
- `components/cards/WorkspaceCard.tsx`
- `components/feedback/EmptyState.tsx`

### 覆寫（原為 placeholder）
- `app/(site)/events/page.tsx`
- `app/(site)/services/page.tsx`
- `app/(site)/offers/page.tsx`
- `app/(site)/workspaces/page.tsx`
- `app/(site)/events/[id]/page.tsx`
- `app/(site)/services/[id]/page.tsx`
- `app/(site)/offers/[id]/page.tsx`
- `app/(site)/workspaces/[id]/page.tsx`
- `app/(site)/events/[id]/not-found.tsx`
- `app/(site)/services/[id]/not-found.tsx`
- `app/(site)/offers/[id]/not-found.tsx`
- `app/(site)/workspaces/[id]/not-found.tsx`
- `next.config.ts`

---

## 4. Blocking Prerequisites

| 項目 | 原因 | 處理方式 |
|------|------|----------|
| `next.config.ts` 加 picsum.photos remotePatterns | Week 2 Explore 頁因使用 `<img>` 而非 `next/image` 規避此問題；Week 3 Card 元件改用 `next/image`，需要 remotePatterns | 已在 Week 3 開始時補上，加入 `images.remotePatterns` 設定 |

---

## 5. 偏離計畫之處

| 偏離點 | 原因 | 影響 |
|--------|------|------|
| Detail 頁的 `Save` 按鈕為 UI-only placeholder（無實際功能） | 按照 impl_plan T5 決策：Save toggle 為 Client Component，依賴 saved-store（Week 4 任務）；本週不接 store | 符合計畫分週安排，Week 4 接入 saved-store 時替換 placeholder |
| Explore 頁的 `ExploreCard` 使用 `<img>` 仍未更新 | Explore 頁在 Week 2 用 `<img>` + eslint-disable 建立，Week 3 未動 Explore 頁原始碼（非本週範圍） | 不影響 Week 3 驗收；可在 Week 5 視覺打磨統一改用 next/image |

---

## 6. 已執行的檢查

### 🔨 Build
```
npm run build → Exit code: 0
✓ Compiled successfully in 2.0s
✓ Finished TypeScript in 2.1s
✓ 15 routes generated
  分類頁 (ƒ Dynamic)：/events、/services、/offers、/workspaces
  Detail 頁 (ƒ Dynamic)：/events/[id]、/services/[id]、/offers/[id]、/workspaces/[id]
```

### 📏 Lint
```
npm run lint → Exit code: 0 (no errors, no warnings)
```

### 🧪 Test
Week 3 計畫未要求單元測試（implementation_plan_v1.md Week 3 任務清單中無測試項目）。

---

## 7. 目前已知問題 / 待下週處理

1. **Save 按鈕無功能** — 所有 detail 頁的 `♡ Save` 按鈕為 UI-only，Week 4 接入 `saved-store.ts`
2. **Explore 頁 ExploreCard 用 `<img>`** — Week 2 遺留，Week 5 視覺打磨可統一改 `next/image`
3. **分類頁不帶保留 city searchParam 的卡片連結** — e.g. `/events/evt-tpe-001` 點到 detail 後 Back 按鈕回到 `/events?city=taipei`（hard-coded city 來自資料本身），功能正確但非 URL 同步

---

## 8. 建議下一個 agent 接手時先看哪些檔案

1. **`md_home/implementation_plan_v1.md`** → Week 4 任務 4.1–4.10（Saved store、Result 頁、Partners 頁、CI、Corner Case）
2. **`app/(site)/events/[id]/page.tsx`** → 參考 Save placeholder 按鈕結構，Week 4 改為 SaveToggle Client Component
3. **`store/city-store.ts`** → 了解現有城市狀態策略，Week 4 建立 `saved-store.ts` 時參考相同目錄
4. **`components/cards/EventCard.tsx`** → Week 4 需要在 Card 上加 Save toggle
5. **`types/shared.ts`** → `BaseItem.isSaved`：Week 4 saved-store 讀/寫此欄位初始值

---

*本週誌由 AI Coding Agent (Antigravity) 建立，2026/03/14。*

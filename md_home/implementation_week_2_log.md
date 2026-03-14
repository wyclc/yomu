# implementation_week_2_log.md — YOMOO Week 2

## 1. 本週目標

完成所有資料基礎與兩個最重要的入口頁面，讓 demo flow A（首次進站）與 flow B（城市切換）可以跑通：
- `mocks/` 全量完成（cities、events、services、offers、workspaces、copy — 48 筆資料）
- Home 頁面所有 7 個區塊完成
- Explore 頁面完成（城市切換可用，四類各 featured × 2 + See All）
- Navbar（桌面 + mobile hamburger）完成
- CitySelector 元件完成，城市切換驅動 Explore 內容

---

## 2. 本週完成項目

| # | 任務 | 狀態 |
|---|------|------|
| 2.1 | `mocks/cities.ts`（3 城市 + DEFAULT_CITY_ID） | ✅ |
| 2.2 | `mocks/events.ts`（3 城市 × 4 筆 = 12 筆，欄位對齊 PRD Ch.10） | ✅ |
| 2.3 | `mocks/services.ts`（12 筆，serviceType: SIM/Laundry/Gym/Transport） | ✅ |
| 2.4 | `mocks/offers.ts`（12 筆，含 isSponsored 標記） | ✅ |
| 2.5 | `mocks/workspaces.ts`（12 筆，type: coworking/cafe，含 isSponsored） | ✅ |
| 2.6 | `mocks/copy.ts`（Home 頁 7 個區塊的靜態 copy，不 hardcode 在 JSX） | ✅ |
| 2.7 | `lib/selectors/index.ts`（getEventsByCity、getServicesByCity、getOffersByCity、getWorkspacesByCity + 4 個 getXxxById 函式） | ✅ |
| 2.8 | `store/city-store.ts`（URL searchParam 策略，resolveCityId + isValidCityId） | ✅ |
| 2.9 | `components/city/CitySelector.tsx`（Client Component，useSearchParams + 自帶 Suspense wrap） | ✅ |
| 2.10 | `components/layout/Navbar.tsx`（桌面 nav links + CitySelector + Partners CTA + mobile hamburger） | ✅ |
| 2.11 | `app/(site)/layout.tsx`（接入 Navbar，全站 bg-gray-950 dark base） | ✅ |
| 2.12 | `app/(site)/page.tsx`（Home：Hero、Idea、What it Solves、Target、How it Works、Featured Categories、Footer） | ✅ |
| 2.13 | `app/(site)/explore/page.tsx`（Server Component，讀 searchParams.city，featured × 2 per 分類，See All links） | ✅ |

---

## 3. 實際修改的檔案清單

### 新建
- `mocks/cities.ts`
- `mocks/events.ts`
- `mocks/services.ts`
- `mocks/offers.ts`
- `mocks/workspaces.ts`
- `mocks/copy.ts`
- `lib/selectors/index.ts`
- `store/city-store.ts`
- `components/city/CitySelector.tsx`
- `components/layout/Navbar.tsx`

### 修改（覆寫）
- `app/(site)/layout.tsx`（加入 Navbar import，加底色）
- `app/(site)/page.tsx`（完整 Home 頁取代 placeholder）
- `app/(site)/explore/page.tsx`（完整 Explore 頁取代 placeholder）

---

## 4. Blocking Prerequisites

無。Week 1 路由骨架與 types/ 均就緒，本週可直接依賴。

---

## 5. 偏離計畫之處

| 偏離點 | 原因 | 影響 |
|--------|------|------|
| `store/city-store.ts` 不引入 Zustand，只提供純函式工具 | 實作 T1 決策「URL searchParam 為 single source of truth」，無需 store 狀態管理，純函式已足夠 | 零影響；城市狀態完全由 URL 驅動，符合 App Router server-first |
| mock data 字串中含有未跳脫的單引號（Da'an、shouldn't）造成 build error | 撰寫 mock data 時未 escape apostrophe，Turbopack strict parsing 報錯 | 立即修正（改用雙引號 wrap），build 通過，偏離已消除 |
| Explore 頁 `ExploreCard` 使用 `<img>` 而非 `next/image` | next/image 需要設定 `remotePatterns`，而 picsum.photos 未在 next.config.ts 加入；圖片是 mock data，優先讓 build 通過 | 加上 `eslint-disable` 注解；Week 3 若 UI 精度要求可升級，但非本週範圍 |

---

## 6. 已執行的檢查

### 🔨 Build
```
npm run build → Exit code: 0
✓ Compiled successfully in 2.7s
✓ Finished TypeScript in 1993.3ms
✓ 15 routes generated
  / (static)     /explore (dynamic — searchParams)
  /events /services /offers /workspaces (static)
  /events/[id] /services/[id] /offers/[id] /workspaces/[id] (dynamic)
```

### 📏 Lint
```
npm run lint → Exit code: 0 (no errors, no warnings)
```

### 🧪 Test
Week 2 計畫未要求單元測試。

---

## 7. 目前已知問題 / 待下週處理

1. **Explore 頁用 `<img>` 而非 `next/image`** — Week 3 建立卡片元件時若要統一，可加 `remotePatterns: [{ protocol: 'https', hostname: 'picsum.photos' }]` 到 `next.config.ts`
2. **Home 頁沒有 loading skeleton** — spec 規定 `/explore/loading.tsx` 有 loading UI；Home 不需要，但 Explore loading 仍是 placeholder，Week 5 精化
3. **CitySelector 選單樣式** — `<option>` 在 Firefox/macOS native select 上可能不顯示 dark bg；這是跨瀏覽器 origin select 限制，demo 環境可接受
4. **`_test_search_params_boundary.tsx`** — Week 1 驗證用元件仍存在，下週可清除（不影響 build/lint）

---

## 8. 建議下一個 agent 接手時先看哪些檔案

1. **`md_home/implementation_plan_v1.md`** → Week 3 任務清單 3.1–3.15（四大分類頁 + Detail 頁）
2. **`lib/selectors/index.ts`** → getXxxByCity / getXxxById 已實作，Week 3 分類頁直接使用
3. **`types/`** → 所有 interface 欄位，卡片元件 props 要嚴格對齊
4. **`mocks/events.ts` / `services.ts` / `offers.ts` / `workspaces.ts`** → 確認資料欄位，detail 頁資料取用
5. **`app/(site)/explore/page.tsx`** → ExploreCard 元件設計，Week 3 卡片可參考或複用

---

*本週誌由 AI Coding Agent (Antigravity) 建立，2026/03/14。*

# YOMOO — 五週前端實作計畫

---

## 1. 文件資訊

| 欄位 | 內容 |
|------|------|
| 文件名稱 | YOMOO Website Demo — 五週前端實作計畫 |
| 版本 | v1.0 |
| 狀態 | 可驅動實作（Draft for Execution） |
| 最後更新日期 | 2026/03/14 |
| 來源文件 | `spot.md`（YOMOO Spot）、`prd.md`（YOMOO Website Demo PRD v2.0）、`spec.md`（YOMOO Website Demo Frontend Spec v1.0） |
| 參考依據 | Next.js App Router 官方文件、Vercel Git-based Deployment 官方文件 |

---

## 2. 專案摘要

### 2.1 專案目標
打造 YOMOO——一個面向 Digital Nomads 的城市探索 Website Demo，讓使用者可以快速找到當地 Events、Services、Local Offers、Workspaces，並透過城市切換、收藏與詳細頁互動完整體驗 product flow。

### 2.2 專案性質
**Prototype（UI/UX Demo）**
- 無後端 API
- 無真實登入
- 無付款 / 預約 / 社交功能
- 全部內容由 mock data 提供
- 收藏狀態僅存 localStorage，不跨裝置同步

### 2.3 核心交付物
| 項目 | 說明 |
|------|------|
| Next.js App Router 專案 | TypeScript + Tailwind CSS，部署至 Vercel |
| 完整路由結構 | Home / Explore / 4 分類頁 / Detail 頁 / Saved / Partners / Result 頁 |
| Mock Data | 3 城市（Taipei / Bali / Lisbon）× 4 分類 × 4 筆 = 48 筆資料 |
| 收藏功能 | 前端 localStorage 狀態，列表與 detail 同步 |
| City Selector | 切換城市後同步更新 Explore 與各分類頁內容 |
| Sponsored & 商業模式 UI | Sponsored 標記、Claim Offer / Book Day Pass placeholder result |
| Responsive Web | Mobile-first，支援 desktop |
| CI/CD | GitHub + Vercel Preview & Production 自動部署 |

### 2.4 五週後預期成果
- 所有頁面可正常瀏覽，路由完整
- 城市切換正確同步
- 收藏狀態於列表/detail 間一致
- 可完整跑完 5 條 demo flow（Landing → Explore → 城市切換 → 分類/Detail → 收藏）
- 部署在 Vercel Production URL，隨時可 demo
- 所有 Corner Case（空狀態、圖片 fallback、長文本、404）均通過驗收

---

## 3. 實作策略總覽

### 3.1 排序邏輯
本專案為純前端 prototype，無後端依賴，但有以下內部依賴鏈：

```
基礎建設 → Mock Data + Types → 路由骨架 → 共用元件 → 核心頁面 → 狀態邏輯 → Demo 強化 → Freeze
```

### 3.2 先做
1. **Week 1**：專案初始化、GitHub repo、Vercel 接通、路由骨架全部建立、Types 定義完成。這是所有後續工作的地基，必須零風險。
2. **Week 2**：Mock data 全量產出、Navbar / City Selector、Home page 完成。

### 3.3 後做
- Detail 頁 UI 細節（Week 3）
- 收藏狀態同步邏輯（Week 3 後半 / Week 4）
- Demo hardening / Corner Case / 結果頁（Week 4~5）

### 3.4 可並行
- Mock data 撰寫 ↔ Home Page UI（Week 2）
- 分類頁開發可四條並行（Events / Services / Offers / Workspaces），但需先等 Types 與 mock data 確認（Week 3）
- Vercel Preview URL 配置 ↔ 元件開發（Week 1 末即可完成）

### 3.5 不能太早做
- Detail 頁必須等對應分類的 mock data schema 確認後才能動；否則介面欄位與資料不符，需重做
- Saved 頁必須等 saved-store 實作完才能連接
- 結果頁（Claim Offer / Book Day Pass）是最後硬化項，Week 4 才做

### 3.6 須提早技術驗證
| 技術點 | 驗證時機 | 風險 |
|--------|----------|------|
| `useSearchParams` 於 App Router 中的 Client Component 邊界控制（城市切換） | Week 1 末 | 若未正確 wrap `<Suspense>`，build 失敗 |
| Route Group `(site)/` 的 layout 繼承 | Week 1 | 影響所有頁面 layout 共用 |
| localStorage 於 SSR 環境的初始化處理 | Week 2 末 | hydration mismatch，需 `useEffect` 延遲讀取 |
| Tailwind CSS v4 vs v3 初始化差異 | Week 1 初始化時 | `create-next-app` 預設可能夾帶 v4，需確認 |

---

## 4. Workstreams

### WS-1：Frontend Architecture
**目標**：建立可讓所有頁面平穩開發的技術基礎  
**內容**：`create-next-app`、TypeScript 設定、Tailwind CSS 設定、`app/` 目錄結構、路由骨架（所有 `page.tsx` placeholder）、`loading.tsx`、`not-found.tsx`、alias 設定（`@/`）  
**依賴**：無  

### WS-2：Mock Data & Types
**目標**：產出完整、可驅動所有頁面的 mock data 與 TypeScript types  
**內容**：`types/` 全部 interface 定義、`mocks/` 所有資料檔（cities、events、services、offers、workspaces）——3 城市 × 4 分類 × 4 筆，加 image placeholder URL  
**依賴**：WS-1（types 目錄建立）  

### WS-3：Route & Navigation
**目標**：所有路由可正常跳轉，Navbar 桌面/手機版皆可用  
**內容**：`(site)/layout.tsx` 配置 Navbar、`components/layout/Navbar`（含 mobile hamburger）、`components/city/CitySelector`（useSearchParams 邊界控制）、所有 `<Link>` 路由連接  
**依賴**：WS-1  

### WS-4：City Selector State
**目標**：城市切換正確驅動 Explore 與分類頁內容過濾  
**內容**：`store/city-store.ts`（Zustand 或 React Context + URL search param 雙軌）、`lib/selectors/` 依城市篩選 mock data 的工具函式、CitySelector 觸發城市變更後推進 URL searchParam  
**依賴**：WS-2、WS-3  

### WS-5：Core Page Implementation
**目標**：完成所有頁面的 UI 與資料串接  
**內容**：
- **Home**：Hero、Idea、What it Solves、Target、How it Works、Featured Categories、Footer
- **Explore**：城市 header、Featured Events × 2、Useful Services × 2、Local Offers × 2、Workspaces × 2、四個 See All 連結
- **Events / Services / Offers / Workspaces 分類頁**：卡片列表、tag、空狀態
- **Detail Page（四類）**：image、title、city、summary、key info 欄位、CTA button、Save toggle
- **Saved**：Saved List、空狀態
- **For Partners**：合作說明、Featured Listing、Sponsored Offers、Lead Generation placeholder
- **Result 頁**：Claim Offer Result、Book a Day Pass Result（靜態 placeholder）  
**依賴**：WS-2、WS-3、WS-4  

### WS-6：Saved（收藏）功能
**目標**：收藏狀態在卡片、detail 頁、Saved 頁三處保持一致  
**內容**：`store/saved-store.ts`（localStorage 持久化，`useEffect` 初始化避免 hydration mismatch）、Save toggle 元件、Saved 頁連接 store  
**依賴**：WS-5（Detail UI 存在後才接 save 邏輯）  

### WS-7：GitHub / Vercel / CI/CD Setup
**目標**：從 Week 1 起即有可用的 Preview URL 與 Production URL  
**內容**：建立 GitHub repo（private）、連接 Vercel、確認 Preview / Production branch 策略（`main` → Production，feature branches → Preview）、Week 3 加 GitHub Actions lint + type-check、Week 5 前 freeze `main`  
**依賴**：WS-1  

### WS-8：QA & Test Readiness
**目標**：確保 demo 前所有核心 flow 無破損  
**內容**：手動 QA checklist（5 條 demo flow）、Corner Case 驗收（空狀態、圖片 fallback、長文本、404）、Responsive 驗收（375px / 768px / 1280px）、收藏同步驗收  
**依賴**：WS-5、WS-6  

### WS-9：Demo Hardening
**目標**：讓 demo 流程不出意外，視覺精緻度達到可對外展示標準  
**內容**：loading UI 確認、placeholder image 統一、Sponsored badge 視覺確認、CTA placeholder result 頁確認、mobile navbar 測試、demo script 排定、Vercel Production URL 確認  
**依賴**：WS-8  

---

## 5. 五週總覽

| 週次 | 主題 | 核心產出 |
|------|------|----------|
| **Week 1** | 基礎建設 + 路由骨架 | GitHub repo、Vercel 接通、所有路由 placeholder、Types 完成 |
| **Week 2** | Mock Data + 首頁 + Explore | Mock data 全量完成、Home 頁完成、Explore 頁完成、Navbar + CitySelector 完成 |
| **Week 3** | 四大分類頁 + Detail 頁 | Events / Services / Offers / Workspaces 分類頁完成、四類 Detail 頁完成 |
| **Week 4** | 收藏 + 硬化 + Partners + Result | Saved 功能完成、For Partners 完成、Result 頁完成、CI 加入、Corner Case 修正 |
| **Week 5** | Demo 強化 + Freeze + QA | 全流程 QA、Demo Hardening、main branch freeze、Production URL 確認、demo 排練 |

---

## 6. Detailed Weekly Plan

---

### Week 1：基礎建設 + 路由骨架

#### 本週目標
建立零風險的技術地基：從空資料夾到「所有路由可訪問的 Next.js App Router 專案，已連接 GitHub + Vercel Preview」。

#### 本週核心產出
- GitHub repo（含 README）
- Vercel 連結，Preview URL 可用
- 所有 `page.tsx` 均有 placeholder（不為空白）
- `types/` 全部 interface 定義完成
- `app/` 目錄結構與 Route Group `(site)/` 確立

#### 主要工作項目與任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|------|------|------|--------|
| 1.1 | 建立 GitHub repo（private），推送初始 commit | 版本控管基礎 | 無 | 否 |
| 1.2 | `npx create-next-app@latest` 建立專案，選 TypeScript + Tailwind CSS + App Router + Src-off | 專案初始化 | 1.1 | 否 |
| 1.3 | 確認 Tailwind CSS 版本（v3 or v4），調整 `tailwind.config.ts` 與 `globals.css` | 避免 CSS 設定衝突 | 1.2 | 否 |
| 1.4 | 設定 `tsconfig.json` path alias：`@/*` → 專案根 | 整個專案 import 一致 | 1.2 | 可與 1.3 並行 |
| 1.5 | 建立 `app/(site)/layout.tsx`（Route Group，含 Navbar slot）及所有 placeholder `page.tsx` | 所有路由可訪問 | 1.2 | 否 |
| 1.6 | 建立 `app/not-found.tsx`（全域 404）與 `app/(site)/explore/loading.tsx` | 基礎 fallback | 1.5 | 可與 1.5 並行 |
| 1.7 | 建立 `types/` 所有 interface：`City`、`Event`、`Service`、`Offer`、`Workspace`、`Shared` | Mock data 與元件開發的類型基礎 | 1.2 | 可並行於 1.5~1.6 |
| 1.8 | 連接 Vercel：GitHub repo → Vercel project，確認 Preview URL 可訪問 | CI/CD 基礎，從第一天起有可見 URL | 1.1 | 否 |
| 1.9 | 驗證 `useSearchParams` 邊界（建一個 test client component，確認需 `<Suspense>` wrap） | 排除 build 失敗風險 | 1.5 | 否 |

#### 本週交付物（可檢查）
- `github.com/[org]/yomoo` repo 可訪問
- Vercel Preview URL 可打開（顯示任意 placeholder 即算通過）
- `app/` 目錄下所有 `page.tsx` 存在，路由可訪問：`/`、`/explore`、`/events`、`/events/[id]`、`/services`、`/services/[id]`、`/offers`、`/offers/[id]`、`/workspaces`、`/workspaces/[id]`、`/saved`、`/partners`、`/result/claim-offer`、`/result/book-day-pass`
- `types/` 下 7 個 `.ts` 文件存在，interface 欄位與 PRD 第十章定義一致
- `npm run build` 無 error

#### 本週驗收方式
1. 開啟 Vercel Preview URL，手動訪問每條路由，均顯示 placeholder 文字（不 404）
2. `npm run build` 本地執行無 error
3. `types/` 中 `Workspace` interface 包含 `id / title / city / type / price / amenities / description / image / isSaved / isSponsored` 全部欄位

#### 本週風險與注意事項
- `create-next-app` 可能預設 Tailwind v4（Beta），若有衝突需降版至 v3（穩定）
- Route Group `(site)/` 的 layout 繼承需確認 Navbar 不重複渲染
- `useSearchParams` 未 wrap `<Suspense>` 在 `next build` 時會 error，Week 1 就驗證

---

### Week 2：Mock Data + Home 頁 + Explore 頁 + Navbar

#### 本週目標
完成所有資料基礎與兩個最重要的入口頁面；讓 demo flow A（首次進站）與 flow B（城市切換）可以跑通。

#### 本週核心產出
- `mocks/` 全量完成（48 筆 + cities.ts + copy.ts）
- Home 頁面所有區塊完成
- Explore 頁面完成（城市切換可用）
- Navbar（桌面 + mobile hamburger）完成
- CitySelector 元件完成，城市切換驅動 Explore 內容

#### 主要工作項目與任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|------|------|------|--------|
| 2.1 | 撰寫 `mocks/cities.ts`（Taipei / Bali / Lisbon 定義） | City Selector 的資料來源 | W1 types | 否 |
| 2.2 | 撰寫 `mocks/events.ts`（3城市 × 4筆 = 12筆，欄位對齊 PRD Ch.10） | Events 頁與 Explore 的資料 | 2.1、types | 可與 2.3~2.5 並行 |
| 2.3 | 撰寫 `mocks/services.ts`（12筆，serviceType 含 SIM/洗衣/健身/交通） | Services 頁資料 | 同上 | 可並行 |
| 2.4 | 撰寫 `mocks/offers.ts`（12筆，包含 isSponsored 標記） | Offers 頁資料 | 同上 | 可並行 |
| 2.5 | 撰寫 `mocks/workspaces.ts`（12筆，type 含 coworking/cafe，isSponsored） | Workspaces 頁資料 | 同上 | 可並行 |
| 2.6 | 撰寫 `lib/selectors/` 篩選函式（`getEventsByCity`、`getWorkspacesByCity` 等） | 城市切換的資料過濾工具 | 2.2~2.5 | 否 |
| 2.7 | 建立 `store/city-store.ts`（優先使用 URL searchParam `?city=taipei` 作為 single source of truth） | 城市狀態不需額外 store，URL 即狀態 | 2.1 | 可於 2.2~2.5 期間並行 |
| 2.8 | 實作 `components/city/CitySelector`（Client Component，wraps `useSearchParams`，需 `<Suspense>`） | 切換城市觸發 URL 更新 | 2.7、W1 驗證 | 否 |
| 2.9 | 實作 `components/layout/Navbar`（桌面 nav links + 右側 CitySelector + mobile hamburger） | 所有頁面共用導覽 | 2.8 | 否 |
| 2.10 | 實作 Home 頁面（7 個區塊：Hero / Idea / What it Solves / Target / How it Works / Featured Categories / Footer） | demo flow A 的起點 | W1 路由 | 可於 2.2~2.5 並行 |
| 2.11 | 實作 Explore 頁面（城市 header + 4 類各取 2 筆 featured + See All 連結，依 city searchParam 過濾） | demo flow B 的主頁面 | 2.6、2.8、2.10 | 否 |

#### 本週交付物（可檢查）
- `/` 首頁所有 7 個區塊可看到，CTA「Start Exploring」可點擊並導至 `/explore`
- `/explore?city=taipei`（或 bali / lisbon）顯示對應城市的 featured 內容各 2 筆
- CitySelector 切換可更換城市，Explore 內容同步更新
- Navbar 在手機版顯示 hamburger menu
- `mocks/` 所有 5 個檔案存在，每個城市均有 4 筆資料

#### 本週驗收方式
1. 切換城市為「Bali」，Explore 頁所見 Events 均標記 city: 'bali'
2. 首頁 CTA 點擊後正確導至 `/explore`
3. 手機模擬（375px）Navbar hamburger 可展開/收合
4. `npm run build` 無 error

#### 本週風險與注意事項
- CitySelector 使用 `useSearchParams` 必須 confirm 有 `<Suspense>` 邊界，否則 build error
- Explore 頁預設城市需有明確 fallback（建議預設 `taipei`，或第一個 city）
- Home 頁面的 copy（Idea / What it Solves 等）直接來自 `mocks/copy.ts`，不要 hardcode 在 JSX

---

### Week 3：四大分類頁 + 四類 Detail 頁

#### 本週目標
完成所有分類頁與 detail 頁，demo flow C（進入分類、查看詳情）可完整跑通。

#### 本週核心產出
- Events / Services / Local Offers / Workspaces 四個分類列表頁完成
- 四類 Detail 頁（`/events/[id]`、`/services/[id]`、`/offers/[id]`、`/workspaces/[id]`）完成
- 卡片元件（`components/cards/`）四種完成
- 空狀態元件完成
- `not-found.tsx` 各 detail 路由均有

#### 主要工作項目與任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|------|------|------|--------|
| 3.1 | 實作 `components/cards/EventCard`（title / date / location / description / tag / Save toggle） | Events 分類頁與 Explore featured 複用 | W2 mock data | 否 |
| 3.2 | 實作 `components/cards/ServiceCard`（name / type / area / description） | Services 頁 | W2 | 可與 3.1 並行 |
| 3.3 | 實作 `components/cards/OfferCard`（title / merchant / discount / validUntil / CTA / Sponsored badge） | Offers 頁 | W2 | 可並行 |
| 3.4 | 實作 `components/cards/WorkspaceCard`（name / type / price / amenities / Sponsored badge） | Workspaces 頁 | W2 | 可並行 |
| 3.5 | 實作 `components/feedback/EmptyState`（通用空狀態元件，帶 icon + 文字） | 空分類顯示 | 無 | 可並行 |
| 3.6 | 實作 Events 分類頁（`/events?city=...`，依 city 過濾，渲染 EventCard 列表，空狀態） | 分類頁 | 3.1、3.5、W2 selectors | 否 |
| 3.7 | 實作 Services 分類頁（`/services?city=...`） | 分類頁 | 3.2、3.5 | 可與 3.6 並行 |
| 3.8 | 實作 Offers 分類頁（`/offers?city=...`） | 分類頁 | 3.3、3.5 | 可並行 |
| 3.9 | 實作 Workspaces 分類頁（`/workspaces?city=...`） | 分類頁 | 3.4、3.5 | 可並行 |
| 3.10 | 實作通用 Detail 佈局元件（`components/detail/DetailLayout`：image / title / city / summary / key info / CTA / Save）| detail 四類共用 | 3.1~3.4 完成後 | 否 |
| 3.11 | 實作 EventDetail 頁（`/events/[id]`，by id 查 mock data，not-found 若無） | detail 流程 | 3.10 | 否 |
| 3.12 | 實作 ServiceDetail 頁（`/services/[id]`） | detail 流程 | 3.10 | 可與 3.11 並行 |
| 3.13 | 實作 OfferDetail 頁（`/offers/[id]`） | detail 流程 | 3.10 | 可並行 |
| 3.14 | 實作 WorkspaceDetail 頁（`/workspaces/[id]`，CTA 為 Book a Day Pass → `/result/book-day-pass`） | detail 流程 | 3.10 | 可並行 |
| 3.15 | 各 detail 路由加 `not-found.tsx`（id 不存在時顯示） | 錯誤處理 | 3.11~3.14 | 可並行 |

#### 本週交付物（可檢查）
- 訪問 `/events?city=bali` 顯示 4 張 EventCard
- 訪問 `/events/[任意有效id]` 顯示 detail 完整內容
- 訪問 `/events/invalid-id` 顯示 not-found 畫面
- 四類分類頁的空狀態：若 city 切換後某城市某類別資料為空，顯示 EmptyState（可用 mock data 製造空城市測試）
- Sponsored badge 在 WorkspaceCard / OfferCard 中顯示正確

#### 本週驗收方式
1. 走完 demo flow C 全程（Navbar → Events → EventCard → EventDetail）無斷點
2. 四類分類頁均依城市正確過濾（Taipei Events 不顯示 Bali 資料）
3. `not-found.tsx` 測試：手動輸入錯誤 id，顯示 not-found UI
4. 卡片長文本測試：description 超過 2 行，以 line-clamp truncate，不破版

---

### Week 4：收藏功能 + For Partners + Result 頁 + CI + Corner Case

#### 本週目標
完成收藏 demo flow（flow D）、商業入口頁、結果頁，加入最小 CI，修正所有已知 Corner Case。

#### 本週核心產出
- `store/saved-store.ts` 完成（localStorage 持久化）
- 收藏狀態在卡片 / detail / Saved 頁三處一致
- For Partners 頁完成
- Claim Offer Result / Book Day Pass Result 頁完成
- GitHub Actions 加入 lint + type-check
- Corner Case 修正清單完成

#### 主要工作項目與任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|------|------|------|--------|
| 4.1 | 實作 `store/saved-store.ts`（React Context 或 Zustand，`useEffect` 初始化 localStorage，避免 hydration mismatch） | 收藏狀態全域來源 | 無 | 否 |
| 4.2 | 將 Save toggle 接上 saved-store（在 EventCard / ServiceCard / OfferCard / WorkspaceCard / Detail 頁） | 收藏互動 | 4.1、W3 卡片 | 否 |
| 4.3 | 實作 Saved 頁（讀 saved-store，渲染對應卡片列表，空狀態顯示「尚無收藏」） | demo flow D 終點 | 4.1、4.2 | 否 |
| 4.4 | 驗收收藏同步：在分類頁 Save → 進 detail 確認 Save 狀態一致 → 進 Saved 頁確認出現 | 避免狀態不一致 | 4.3 | 否 |
| 4.5 | 實作 `/result/claim-offer`（靜態 placeholder，顯示「感謝！優惠已記錄」等文字 + 返回按鈕） | demo flow E CTA 結果 | W1 路由 | 可並行 |
| 4.6 | 實作 `/result/book-day-pass`（靜態 placeholder，顯示「Day Pass 申請已送出」等文字 + 返回按鈕） | demo flow E | W1 路由 | 可並行 |
| 4.7 | 實作 `For Partners` 頁（`/partners`：合作說明文字、Featured Listing / Sponsored Offers / Lead Generation 三個入口 placeholder） | 商業模式展示 | W1 路由 | 可並行 |
| 4.8 | 加入 `.github/workflows/ci.yml`：`npm run lint && npx tsc --noEmit`，觸發於 PR 與 push to main | 最小 CI，避免 type error 破壞 main | W1 GitHub repo | 否 |
| 4.9 | Corner Case 修正：圖片 fallback（`onError` → placeholder.jpg）、404 global、長文本 line-clamp、空狀態 | 視覺與流程健全 | W3 全頁面 | 否 |
| 4.10 | Responsive 檢查：375px / 768px / 1280px 三個斷點，確認 Navbar / Card / Detail 不破版 | Mobile-first 驗收 | 4.9 | 否 |

#### 本週交付物（可檢查）
- 點 Save → 進 Saved 頁可看到收藏項目
- 取消收藏後 Saved 頁同步消失
- 重新整理瀏覽器後收藏狀態仍保留（localStorage 持久化）
- `/result/claim-offer` 與 `/result/book-day-pass` 有完整 UI，有返回按鈕
- `/partners` 有三個商業模式區塊
- GitHub Actions CI 在 PR 自動執行

#### 本週驗收方式
1. 走完 demo flow D 全程（Save → Saved 頁 → 取消收藏 → 確認消失）
2. 走完 demo flow E（Claim Offer CTA → result 頁，有返回首頁 button）
3. 手機（375px）Chrome DevTools 模擬：所有頁面無橫向 overflow
4. CI badge 在 GitHub repo 顯示 passing

---

### Week 5：Demo 強化 + 全流程 QA + Freeze + Demo 排練

#### 本週目標
Demo 品質衝刺週。所有頁面不只「可用」，更要「一眼品質到位」。主 branch freeze，Production URL 確認，完整 demo 排練至少一次。

#### 本週核心產出
- 全路由 QA 通過（手動 check 所有頁面）
- Demo script 排定（5 條 flow 的走法與台詞）
- `main` branch 沒有未通過 CI 的 PR
- Vercel Production URL 對外展示可用
- `implementation_plan_v1.md` 上的 Demo Readiness Checklist 全打勾

#### 主要工作項目與任務拆解

| # | 任務 | 目的 | 依賴 | 可並行 |
|---|------|------|------|--------|
| 5.1 | 全頁面手動 QA（走完 Demo Readiness Checklist 每一條） | 確保零斷點 | W4 全完成 | 否 |
| 5.2 | Loading UI 確認（`exploring/loading.tsx` Skeleton 顯示正確） | 避免 blank flash | W4 | 可並行 |
| 5.3 | Sponsored badge、CTA button、Save toggle 視覺打磨 | Demo 時視覺精緻 | W4 | 可並行 |
| 5.4 | Image placeholder 統一（所有 mock data 的 image 加統一 placeholder URL，格式一致） | 無破版圖片 | W4 | 可並行 |
| 5.5 | Demo script 撰寫（5 條 flow 的操作順序、停留時間、強調點） | Demo 逐步跑順 | W4 | 可並行 |
| 5.6 | `main` branch freeze：不允許非 hotfix 的 PR merge；所有未完成 branch 關閉或標記 do-not-merge | 確保 Production 穩定 | 5.1 | 否 |
| 5.7 | 確認 Vercel Production URL（`main` 最新 deploy 成功，無 build error） | Demo URL 確認 | 5.6 | 否 |
| 5.8 | Demo 排練（按 script 實際走一次，記錄任何卡點） | 排除現場失誤 | 5.7 | 否 |
| 5.9 | Hotfix 視窗（排練後如有緊急修正，快速 PR + 重新 deploy） | 最後保險 | 5.8 | 否 |

#### 本週交付物（可檢查）
- Demo Readiness Checklist 每一條均打勾
- Vercel Production URL 可訪問，`main` deploy 狀態為 Ready
- Demo script 文件存在（可為 `md_home/demo_script.md`）
- 5 條 demo flow 均可在 <5 分鐘內完整示範

#### 本週驗收方式
1. 按 Demo Readiness Checklist 逐條手動驗收
2. Vercel dashboard 確認 Production 最新 deployment 狀態 = Ready
3. 排練時計時，每條 flow ≤ 2 分鐘

#### 本週風險與注意事項
- **Week 5 不得加新功能**，只允許 bug fix 與視覺打磨
- 排練如發現重大流程缺陷，立刻 hotfix，不延期 demo
- Vercel `main` branch 需確認不會因 merge 錯誤 commit 觸發破損 build

---

## 7. 關鍵技術決策點

| # | 決策內容 | 最晚第幾週拍板 | 若不拍板的後果 | 建議保守方案 |
|---|----------|---------------|--------------|-------------|
| T1 | City 狀態：使用 URL searchParam（`?city=taipei`）或 Zustand store | **Week 1** | Week 2 CitySelector 與 Explore 衝突，重寫 | 用 URL searchParam，最符合 App Router server-first；CitySelector 為 Client Component，`<Suspense>` wrap |
| T2 | Tailwind CSS v3 或 v4 | **Week 1** | Week 3 後改版成本高 | 使用 v3（穩定），除非 create-next-app 預設 v4 且無衝突 |
| T3 | Saved store：React Context 或 Zustand | **Week 2** | Week 4 接 Save toggle 時架構不穩 | React Context + useReducer（零額外依賴）；若複雜度高再引入 Zustand |
| T4 | Mock data image：使用外部 placeholder（unsplash/picsum）或本地 static | **Week 2** | Week 3 卡片圖片全壞 | 使用 `https://picsum.photos/seed/[id]/400/300` 穩定可用，不依賴外部帳號 |
| T5 | Detail 頁：Server Component fetch mock data by id 或 Client Component | **Week 2** | Week 3 Detail 與 save toggle 衝突 | Page 層用 Server Component 取資料，Detail 內 Save toggle 為 Client Component，透過 props 傳入 initialSaved |
| T6 | CI：GitHub Actions or Vercel-native check only | **Week 3** | Week 4 可能有 type error 進 main | 加最小 GitHub Actions：lint + `tsc --noEmit`，5 分鐘內完成 |

---

## 8. GitHub / Vercel / CI/CD 里程碑

| 里程碑 | 執行週次 | 具體動作 |
|--------|----------|----------|
| 建立 GitHub repo | **Week 1 Day 1** | 私有 repo，add README，push 初始 commit |
| 連接 Vercel | **Week 1 Day 2** | Vercel import GitHub repo，設定 Framework = Next.js，確認 Preview URL |
| Preview flow 就緒 | **Week 1 結束** | 任意 feature branch push → Vercel 自動產出 Preview URL |
| Production 首次 deploy | **Week 2 結束** | `main` 包含可用 Home + Explore，Production URL 可展示 |
| 最小 CI 加入 | **Week 4** | `.github/workflows/ci.yml`：lint + tsc，PR trigger |
| main branch freeze | **Week 5 中期** | 關閉所有非必要 PR，保護 main（require CI pass + 1 review） |
| Production URL 最終確認 | **Week 5 最後** | Vercel dashboard 確認 main 最新 deploy = Ready |

---

## 9. Definition of Done

### 功能層
- [ ] 5 條 demo flow 均可從頭到尾無斷點完成
- [ ] 城市切換（Taipei / Bali / Lisbon）正確過濾所有分類內容
- [ ] 收藏操作（Save / Unsave）在卡片、detail、Saved 頁三處狀態一致
- [ ] CTA（Claim Offer / Book Day Pass）導至對應 placeholder result 頁，有返回按鈕
- [ ] Sponsored 標記正確顯示在有 `isSponsored: true` 的 Offer / Workspace 卡片

### UI 層
- [ ] 所有頁面在 375px / 768px / 1280px 正常顯示，無橫向 overflow
- [ ] 所有卡片長文本以 line-clamp 截斷，不破版
- [ ] 圖片皆有 fallback（`onError` → placeholder）
- [ ] Navbar mobile hamburger 可展開/收合
- [ ] 空狀態 EmptyState 元件顯示正確（Saved 空、分類空）
- [ ] loading UI（Skeleton 或 Spinner）在 `/explore` 有顯示

### 路由與互動層
- [ ] 所有路由正確可訪問（14 條路由全部驗證）
- [ ] 不存在的 detail id 顯示 `not-found.tsx`（各分類均測試）
- [ ] 全域 404（`app/not-found.tsx`）可訪問
- [ ] `<Link>` 導航無錯誤跳轉

### 測試層
- [ ] 所有 Corner Case 手動驗收通過（見 Section 10）
- [ ] CI 在 GitHub Actions 顯示 passing
- [ ] `npm run build` 本地無 error

### 部署層
- [ ] Vercel Production URL 可公開訪問
- [ ] `main` branch 最新 deploy = Ready
- [ ] 無 console error 於 Production

### Prototype 限制說明
- 收藏狀態僅存 localStorage，**不跨裝置**、**清除後消失**
- 所有 CTA 均為 placeholder，**不觸發任何真實交易**
- 無任何身份驗證，**任何人皆可訪問所有頁面**
- 城市切換僅過濾 mock data，**不使用真實定位**
- 以上限制為明確設計決定，demo 時須說明

---

## 10. Demo Readiness Checklist

### 路由完整性
- [ ] `/` 首頁可訪問，所有 7 個區塊顯示
- [ ] `/explore?city=taipei` 顯示 Taipei 資料
- [ ] `/explore?city=bali` 顯示 Bali 資料
- [ ] `/explore?city=lisbon` 顯示 Lisbon 資料
- [ ] `/events`、`/services`、`/offers`、`/workspaces` 分類頁可訪問
- [ ] `/events/[有效id]` 顯示 EventDetail
- [ ] `/services/[有效id]`、`/offers/[有效id]`、`/workspaces/[有效id]` 同上
- [ ] `/events/invalid-id` 顯示 not-found
- [ ] `/saved` 可訪問，初始顯示空狀態
- [ ] `/partners` 可訪問，三個商業模式區塊顯示
- [ ] `/result/claim-offer`、`/result/book-day-pass` 可訪問
- [ ] 任意不存在路由顯示全域 404

### Demo Flow 完整性
- [ ] Flow A：`/` → CTA → `/explore` ✓
- [ ] Flow B：CitySelector 切換 Bali → Lisbon → Taipei，內容同步 ✓
- [ ] Flow C：`/explore` → See All Events → EventCard → EventDetail ✓
- [ ] Flow D：EventDetail Save → `/saved` 查看 → Unsave → 消失 ✓
- [ ] Flow E：OfferDetail Claim Offer → `/result/claim-offer` ✓

### 視覺與 Responsive
- [ ] 手機（375px）全頁面無橫向 scroll
- [ ] 平板（768px）Navbar 切換正確
- [ ] 桌面（1280px）卡片 grid 正確
- [ ] Sponsored badge 顯示正確（至少 1 筆 Offer、1 筆 Workspace）
- [ ] 空狀態 EmptyState 顯示（Saved 空時）

### 技術健全
- [ ] Vercel Production URL 可用（非 Preview URL）
- [ ] `npm run build` 本地無 error
- [ ] CI badge passing
- [ ] Browser console 無 error（生產模式）
- [ ] 重新整理後收藏狀態保留

---

## 11. 風險清單與對策

### R1：PRD / Spec 模糊點
| 模糊點 | 保守假設 | 對策 |
|--------|----------|------|
| City Selector 預設城市未定義 | 預設 Taipei | Week 1 拍板，寫入 `constants/cities.ts` |
| Explore 頁 featured 內容取法（隨機 or 固定） | 固定取前 2 筆 mock data | Week 2 實作時確認，不做隨機 |
| Services 分類欄位 `serviceType` 確切枚舉 | SIM / Laundry / Gym / Transport（來自 spot.md） | Week 1 types 定義時拍板 |
| For Partners CTA 點擊後行為 | 靜態文字 placeholder，無真實導向 | Week 4 實作時寫死 |

### R2：技術風險
| 風險 | 層級 | 對策 |
|------|------|------|
| `useSearchParams` 未 `<Suspense>` wrap 導致 build 失敗 | 高 | Week 1 驗證，確認後所有使用處統一 wrap |
| localStorage hydration mismatch（SSR/CSR 不一致） | 中 | saved-store 用 `useEffect` 延遲初始化，避免 SSR 讀取 |
| Tailwind v4 語法差異（`@import "tailwindcss"` vs `@tailwind base`） | 中 | Week 1 確認版本，若 v4 則按新語法設定 |
| mock data image URL 失效（外部 CDN） | 低 | 使用 `picsum.photos`，加圖片 `onError` fallback |

### R3：設計延遲風險
| 風險 | 對策 |
|------|------|
| 設計稿延遲，卡住前端 | 前端先用 Tailwind 預設樣式做功能骨架；Week 3 前設計必須確認色板與字體 |
| 設計稿與 Spec 頁面不符 | 以 PRD / Spec 為準，設計需在 Week 2 前確認不追加新頁面 |

### R4：Mock Data 與真實資料差距
| 風險 | 對策 |
|------|------|
| Mock 城市（Taipei/Bali/Lisbon）資料風格不一致 | Week 2 由同一人或同一 AI session 統一撰寫 mock data |
| Mock data 欄位與 types 不符 | types 先定義（Week 1），mock data 嚴格依 interface 撰寫 |

### R5：Demo Auth 被誤當正式方案
本次無 Demo Auth（spot.md 明確：不需登入流程）。注意：
- 若 demo 現場有人詢問「登入後能看到更多嗎」，demo 者須明確說明「這是登入前的 nomad discovery 體驗，後續版本會有個人化」。
- 不得在 prototype 中加入任何真實 session / JWT 機制。

### R6：時程壓力
| 情境 | 對策 |
|------|------|
| Week 3 分類頁延遲 | 四類分類頁可並行；若人力不足，優先完成 Events + Workspaces（demo 最常展示） |
| Week 4 收藏功能複雜 | 若 Zustand 引入有問題，退回 React Context；不拖過 Week 4 |
| Week 5 新功能需求 | 一律拒絕，記錄在 backlog；Week 5 只做 bugfix + polish |

---

## 12. 執行紀律

### 12.1 每週寫 code 時如何遵守此計畫
1. **週初**：對照本計畫的週次工作項目，將任務拆分為 GitHub Issues 或任務清單
2. **週中**：每個 feature 開 feature branch（`feat/week2-home-page`），PR 合併前需 CI pass
3. **週末**：對照本週驗收方式，手動走一遍，確認本週完成定義達成

### 12.2 哪些情況可偏離
- Mock data 欄位新增（只增、不改、不刪）不算偏離，但需更新 `types/`
- UI 視覺微調（顏色、間距、字體大小）不算偏離
- 引入非預計套件（如 Framer Motion）：需記錄，且不得影響 build 速度 > 30%

### 12.3 哪些情況不可偏離
- 不可在 prototype 加入真實後端 API 串接
- 不可在 Week 5 加入新頁面或新功能
- 不可移除任何 PRD 定義的分類頁（Events / Services / Offers / Workspaces）
- 不可移除 For Partners 或 Result 頁（商業模式展示為 demo 核心）
- 不可在 `main` branch 留有 broken build

### 12.4 偏離時如何紀錄
每次偏離計畫，需在對應 GitHub PR 的 description 中寫：
```
## Plan Deviation
- 原計畫：[原任務描述]
- 實際做法：[偏離後做法]
- 原因：[說明]
- 影響範圍：[是否影響其他週次計畫]
```

若偏離影響其他週次計畫或 demo 流程，需同步更新本文件並通知 PM / Tech Lead。

---

*本文件版本 v1.0，2026/03/14。由 AI Tech Lead Agent 依據 spot.md、prd.md、spec.md 生成，供五週實作期間驅動使用。*

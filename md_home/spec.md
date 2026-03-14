### 文件資訊
- **文件名稱**：YOMOO Website Demo Frontend Spec
- **文件版本**：v1.0
- **文件狀態**：可交付前端實作 / QA / AI coding agent
- **最後更新日期**：2026/03/14
- **文件目的**：將 Spot 與 PRD 轉換為可實作的前端規格文件，供前端工程師、QA、AI coding agent 直接使用。
- **來源（Spot / PRD）**：
  - Spot：YOMOO — Spot
  - PRD：YOMOO 網站 Demo 產品需求文件（PRD）v2.0
- **參考依據（官方 Next.js / 官方 Vercel，若有）**：
  - Next.js App Router 官方文件
  - Next.js Server / Client Components 官方文件
  - Next.js Route Groups / loading / not-found / useSearchParams 官方文件
  - Vercel Git-based deployment / Preview / Production / Environment Variables 官方文件

### 前言

#### Spec 目的
本文件定義 YOMOO 網站 demo 的前端實作方式，包含：
- 路由與頁面規格
- 元件與資料模型
- 狀態與互動邏輯
- 錯誤與例外處理
- 測試掛鉤
- 部署與環境前提

#### 文件定位
本文件是 **實作 Spec**，不是 PRD 重述文件。  
本文件重點是：
- 前端怎麼切頁
- 元件怎麼拆
- mock data 怎麼放
- 狀態怎麼同步
- QA 要如何驗證

#### 與 PRD 的關係
- PRD 定義產品範圍、頁面與驗收方向
- 本文件定義技術落地方式
- 若 Spec 與 PRD 有衝突，以 PRD 範圍為準
- 若 PRD 有模糊處，以最保守、最小可行、最適合 prototype 的做法補齊

#### 本文件適用範圍
- Next.js App Router 專案
- TypeScript
- Tailwind CSS
- Vercel 部署
- GitHub workflow
- mock-data prototype

### 開發範圍與限制

#### 本次實作範圍
本次需完成以下網站 demo 功能：
- Home / Landing Page
- Explore 頁
- 分類頁：
  - Events
  - Services
  - Local Offers
  - Workspaces
- 各分類 detail 頁
- Saved 頁
- For Partners placeholder 頁
- CTA 結果頁：
  - Claim Offer Result
  - Book a Day Pass Result
- Navbar
- City Selector
- 收藏功能（前端 mock）
- Sponsored 標記
- 空狀態、404、圖片 fallback、基本 loading UI
- mobile-first responsive web

#### 不在本次範圍
- 後端 API 串接
- 真實登入 / 註冊
- 真實 session / auth
- 付款、訂位、報名、預約、核銷
- 即時定位
- 社交聊天
- booking 系統
- 支付功能
- 多語系
- CMS / 管理後台 / 商家後台
- 推薦演算法
- 通知系統
- Email flow
- 真實 analytics 實作

#### Prototype 限制
- 所有內容皆由 mock data 提供
- 收藏狀態僅為 demo 級前端狀態
- CTA 僅導向 placeholder result page，不觸發真實交易
- 不做登入、驗證、權限
- 只驗證核心 discovery flow：
  - landing → explore
  - city switching
  - category browsing
  - detail viewing
  - saving items

#### 風險提醒
- Spot 與 PRD 原始概念為 app，但本次已明確收斂為網站 demo；實作不得再切回 app 導覽模型。
- Spot 資料需求與 PRD 建議資料量略有差異；本版需採可支撐完整頁面驗收的資料量，但不得擴張成功能性後端。
- 若整頁過度 client 化，會偏離 App Router server-first 做法。
- useSearchParams 是 Client Component hook；若在靜態頁面中使用，必須控制邊界。

### 技術基準
- **Next.js**：使用最新官方穩定文件對齊的 Next.js App Router 專案
- **App Router**：採 App Router 檔案系統路由；使用 `app/`、`layout.tsx`、`page.tsx`、`loading.tsx`、`not-found.tsx`
- **TypeScript**：全專案使用 TypeScript
- **Tailwind CSS**：全專案 UI styling 採 Tailwind CSS
- **GitHub**：作為唯一 Git repo 與 PR review source
- **Vercel**：作為部署平台，使用 Git-based deployment
- **Preview / Production 邏輯**：
  - 非 production branch → Preview Deployment
  - production branch（通常 `main`）→ Production Deployment
- **是否使用 mock data**：是
- **是否使用 demo auth / session**：否
- **哪些是 demo 級做法**：
  - localStorage 或 client state 保存收藏
  - CTA success page 為靜態 placeholder
  - Sponsored 僅為 UI 標記
  - Claim Offer / Book a Day Pass 不接真實 API
- **哪些不是正式安全方案**：
  - 收藏存在 localStorage 不具跨裝置一致性
  - 無任何身份驗證、授權與 session 管理
  - 無交易防重、金流保護、優惠碼防濫用
  - 無真實資料權限邏輯

### 專案結構建議

#### 建議結構
```text
app/
  (site)/
    layout.tsx
    page.tsx
    explore/
      page.tsx
      loading.tsx
    events/
      page.tsx
      [id]/
        page.tsx
        not-found.tsx
    services/
      page.tsx
      [id]/
        page.tsx
        not-found.tsx
    offers/
      page.tsx
      [id]/
        page.tsx
        not-found.tsx
    workspaces/
      page.tsx
      [id]/
        page.tsx
        not-found.tsx
    saved/
      page.tsx
    partners/
      page.tsx
    result/
      claim-offer/
        page.tsx
      book-day-pass/
        page.tsx
  not-found.tsx
  globals.css
  layout.tsx

components/
  layout/
  home/
  explore/
  cards/
  detail/
  city/
  saved/
  feedback/
  ui/

lib/
  selectors/
  formatters/
  routing/
  constants/

mocks/
  cities.ts
  events.ts
  services.ts
  offers.ts
  workspaces.ts
  copy.ts

store/
  city-store.ts
  saved-store.ts

types/
  city.ts
  shared.ts
  event.ts
  service.ts
  offer.ts
  workspace.ts

tests/
  unit/
  integration/
  e2e/
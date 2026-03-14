# YOMOO Website Demo Script (5-Minute Flow)

## 目標對象與情境設定
**對象**：潛在投資人、Partner 商家、早期使用者。
**情境語言**：「想像你是一個剛抵達台北的 Digital Nomad，你需要快速找到哪裡有活動可以認識人、哪裡有穩定的 Coworking space 工作，以及需要一些當地的生活服務。」

---

## Flow A: Landing & Discovery (00:00 - 01:00)
1. **進入首頁 (`/`)**
   - 展示 Hero section 的動態與價值主張：「Arriving somewhere new shouldn't feel like starting from zero.」
   - 快速往下捲動展示「How it Works」與「Featured Categories」。
2. **點擊 CTA**
   - 點擊 Hero 區塊的「Start Exploring」，進入 Explore 頁面 (`/explore`)。

## Flow B: City Switching (01:00 - 01:45)
1. **Explore 頁面視角 (`/explore`)**
   - 介紹畫面結構：由上到下分別是 Featured Events, Useful Services, Local Offers, Workspaces。
   - 說明預設城市為「Taipei」。
2. **使用 Navbar 的 City Selector 切換城市**
   - 點擊右上角下拉選單，將城市從「Taipei」切換至「Bali」。
   - **亮點**：畫面無重新整理的狀態下，所有區塊的內容立刻切換為峇里島當地的活動與空間。

## Flow C: Category & Detail Dive (01:45 - 03:00)
1. **進入特定分類 (`/events`)**
   - 在 Explore 頁面中，找到 Featured Events 區塊的「See All Events」並點擊進入分類列表。
   - 展示卡片的排版、陰影效果，以及過長的內容會自動截斷 (`line-clamp`) 保持整齊。
2. **查看詳細資訊 (`/events/[id]`)**
   - 點擊任意一個 Event 卡片，進入 Detail 頁面。
   - 介紹頁面包含地點、日期時間、詳細介紹等實用資訊。
   - 點擊下方的「Register Interest」按鈕（視為外部彈出或跳轉，目前為 placeholder 或導向 result 頁面）。

## Flow D: Save & Bookmark Sync (03:00 - 04:00)
1. **加入收藏**
   - 在 Detail 頁面點擊「♡ Save」按鈕，狀態立刻切換為「♥ Saved」。
   - 點擊瀏覽器「上一頁」回到卡片列表，展示卡片右上角的愛心圖示也同步亮起。
2. **查看 Saved 頁面 (`/saved`)**
   - 點擊 Navbar 上的「Saved」進入個人的收藏清單。
   - 畫面展示剛剛收藏的 Event 卡片。
3. **取消收藏 (Unsave)**
   - 直接在 Saved 頁面上的卡片點擊愛心取消收藏。
   - 卡片消失，並顯示「Nothing saved yet」的 Empty State。

## Flow E: Business Value & Result CTA (04:00 - 05:00)
1. **展示商業化標籤 (Sponsored)**
   - 點擊 Navbar 的「Workspaces」，找到帶有「Sponsored」金色標籤的空間卡片。
   - **亮點**：向合作夥伴說明，YOMOO 提供給優質商家的曝光版位。
2. **轉換路徑 (Book Day Pass)**
   - 點擊進入 Workspace detail，點擊「Book a Day Pass」。
   - 畫面導向成功結果頁 (`/result/book-day-pass`)，展示順暢的轉換體驗。
3. **Partners 入口 (`/partners`)**
   - 點擊 Navbar 右側黃色的「For Partners」按鈕。
   - 解釋 YOMOO 的三種商業合作模式：Event Sponsors, Premium Listing, Service Integration。

---
**結語**：「這就是 YOMOO 如何為數位游牧者提供一站式城市適應指南的體驗。」

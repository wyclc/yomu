### YOMOO 網站 Demo 產品需求文件（PRD）

---

### 一、文件資訊

- 文件名稱：YOMOO Website Demo PRD  
- 產品名稱：YOMOO  
- 文件版本：v2.0  
- 文件狀態：可交付設計與前端團隊  
- 撰寫日期：2026/03/14  

#### 文件用途
- 定義 YOMOO 網站 demo 的產品目標、範圍、功能、頁面與驗收標準
- 作為 UI/UX 設計、前端 demo 開發與對外展示的共用依據

#### 閱讀對象
- 產品經理
- UI/UX 設計師
- 前端工程師
- 提案 / 展示 / 評審簡報團隊

---

### 二、修訂追蹤表

| 版本 | 日期 | 修訂內容 | 修訂人 |
|-----|-----|-----|-----|
| v1.0 | 2026/03/14 | 初版，依 Spot 圖片內容建立 PRD | PM |
| v2.0 | 2026/03/14 | 改為網站 demo，補入盈利方向、分類定義、網站導覽與頁面邏輯 | PM |

---

### 三、背景簡介（目標 / 背景 / 價值）

### 3.1 產品背景

YOMOO 是一個面向 **數位遊牧族（Digital Nomads）** 的在地探索網站 demo。

核心概念：

- **The Idea**  
  A digital concierge app that links nomads to local events, services, and deals wherever they land.

- **What it Solves**  
  Nomads 在不同城市移動時，常面臨資訊分散、生活重新歸零、難以快速融入當地的問題。

- **The Target**  
  重視連結感、流暢轉換與在地體驗的數位遊牧族。

- **How it Works**  
  整合活動、服務、優惠與工作空間，讓使用者抵達新城市後更快安頓。

本次產品型態：

**Website Demo（非原生 App）**

---

### 3.2 產品目標

提供一個可互動展示的網站原型，幫助使用者快速找到：

- 當地活動（Events）
- 實用服務（Services）
- 在地優惠（Local Offers）
- 工作空間（Workspaces）

降低城市轉換的重新適應成本。

---

### 3.3 產品價值

- 降低搜尋成本
- 降低適應成本
- 提高選擇效率
- 建立在地連結感
- 保留商業延展性

---

### 四、產品範圍

### 4.1 本次範圍

本次為 **Responsive Website Demo**

包含：

- Landing Page
- Navbar
- City Selector
- Explore Page
- 四大分類
  - Events
  - Services
  - Local Offers
  - Workspaces
- Detail Page
- Saved
- 商業模式展示入口

---

### 4.2 本次不做

本次 demo 不包含：

- 後端 API
- 會員登入
- 付款流程
- 預約
- 商家後台
- 真實定位
- 推薦演算法
- 社群
- CMS
- Email Flow
- 通知系統

---

### 4.3 Prototype vs 正式產品

#### Prototype

- 前端 mock
- mock data
- 頁面跳轉
- 收藏互動
- 城市切換
- 商業模式展示

#### 未來正式產品

- 會員系統
- 商家合作
- 預約與交易
- 推薦排序
- 會員升級
- 廣告分潤

---

### 五、使用者角色

### 5.1 主要角色

**Digital Nomad**

特徵：

- 在城市間移動
- 遠距工作
- 需要快速建立生活節奏

需求：

- 找工作空間
- 找活動
- 找服務
- 找優惠

---

### 5.2 次要角色

**剛抵達城市的新使用者**

需求：

- 快速理解網站用途
- 無學習成本
- 快速探索

---

### 5.3 未來角色

本次不做：

- 商家
- 活動主辦
- coworking
- 廣告主
- 平台營運

---

### 六、核心功能清單

### 6.1 Home / Landing

目的：

- 說明 YOMOO
- 建立品牌印象

內容：

- Hero
- The Idea
- What it Solves
- The Target
- How it Works
- Featured Categories
- CTA

---

### 6.2 City Selector

功能：

- 顯示目前城市
- 切換城市
- 同步更新 Explore

---

### 6.3 Explore

功能：

- 城市內容總覽
- 四大分類入口
- 推薦內容

---

### 6.4 分類頁

#### Events
活動、聚會、工作坊

#### Services
SIM、洗衣、健身、交通

#### Local Offers
優惠與折扣

#### Workspaces
Coworking / Cafe

---

### 6.5 Detail Page

內容：

- 詳細資訊
- CTA
- 收藏

---

### 6.6 Saved

功能：

- 收藏
- 查看收藏
- 取消收藏

---

### 6.7 商業模式展示

展示型：

- Sponsored
- Claim Offer
- Book Day Pass
- For Partners

---

### 七、功能流程

### 流程 A：首次進站

1. 進入首頁
2. 閱讀產品介紹
3. 點擊 Start Exploring
4. 進入 Explore

---

### 流程 B：城市探索

1. 切換城市
2. 瀏覽 Explore
3. 進入分類

---

### 流程 C：查看詳情

1. 進入分類
2. 點擊卡片
3. 查看 detail

---

### 流程 D：收藏

1. 點擊 Save
2. Saved 頁查看
3. 取消收藏

---

### 流程 E：商業入口

1. Claim Offer
2. Book Pass
3. Placeholder

---

### 八、資訊架構（IA）

Home  
Explore  
Events  
Services  
Local Offers  
Workspaces  
Saved  
For Partners

---

### Navbar

- Home
- Explore
- Events
- Services
- Local Offers
- Workspaces
- Saved

右側：

- City Selector
- CTA

---

### 九、頁面設計需求

### 設計原則

- responsive web
- mobile first
- 卡片式設計
- 易掃讀
- CTA 明確

---

### 9.2 Home

區塊：

1. Hero
2. Idea
3. What it Solves
4. Target
5. How it Works
6. Featured Categories
7. Footer

---

### 9.3 Explore

區塊：

- 城市
- Featured Events
- Useful Services
- Local Offers
- Workspaces

---

### 9.4 分類頁

#### Events

卡片：

- title
- date
- location
- description
- tag

---

#### Services

卡片：

- name
- type
- area
- description

---

#### Local Offers

卡片：

- offer title
- merchant
- discount
- valid until
- CTA

---

#### Workspaces

卡片：

- workspace name
- type
- price
- amenities

---

### 9.5 Detail Page

必要：

- image
- title
- city
- summary
- key info
- CTA
- Save

---

### 9.6 Saved

內容：

- Saved List
- 空狀態

---

### 9.7 For Partners

內容：

- 合作說明
- Featured Listing
- Sponsored Offers
- Lead Generation

---

### 十、Mock Data

### 城市

- Taipei
- Bali
- Lisbon

---

### 資料量

Events  
每城市 4

Services  
每城市 4

Local Offers  
每城市 4

Workspaces  
每城市 4

---

### 欄位

Events

- id
- title
- city
- date
- time
- location
- description
- tags
- image
- isSaved

Services

- id
- title
- city
- serviceType
- area
- description
- tags
- image
- isSaved

Local Offers

- id
- title
- city
- merchant
- discount
- validUntil
- condition
- description
- image
- isSaved
- isSponsored

Workspaces

- id
- title
- city
- type
- price
- amenities
- description
- image
- isSaved
- isSponsored

---

### 十一、成功指標

### Demo 指標

使用者可完成：

- 進入首頁
- 進 Explore
- 切換城市
- 查看分類
- 查看 detail
- 收藏內容

---

### 未來產品指標

- Explore CTR
- Save Rate
- Offer CTR
- Sponsored CTR
- City Selector 使用率

---

### 十二、驗收標準

### 整體

- 所有頁面完成
- responsive
- 可完整 demo
- 導覽清楚

---

### 首頁

- 顯示品牌
- 有 CTA
- 有核心內容

---

### Explore

- 城市切換
- 四大分類
- See All

---

### 分類頁

- 可進入 detail
- 卡片顯示
- 空狀態

---

### Detail

包含：

- title
- image
- summary
- CTA
- Save

---

### 收藏

- 可收藏
- Saved 頁
- 可取消

---

### 商業模式

- Sponsored
- Claim Offer
- For Partners

---

### 十三、Corner Case

### 無資料

- 某分類無資料
- Saved 空

---

### 內容異常

- 標題過長
- 描述過長

---

### 圖片異常

- placeholder
- 不破版

---

### 收藏同步

- 列表與 detail 同步

---

### 城市切換

- 不殘留舊資料
- 正確空狀態

---

### CTA

- placeholder
- 不導錯頁

---

### 裝置

- mobile navbar
- desktop spacing
- touch area

---

### 十四、備註 / 假設

### 合理假設

1. 產品型態

Website Demo  
非 App

2. 分類命名

Deals → Local Offers

3. 角色

只做使用者端

4. 資料

全部 mock data

5. 互動

只做 demo

6. 盈利

預留接口

未來模式：

- Featured Listing
- Sponsored Offers
- Lead Generation
- 會員
- 分潤

7. 裝置策略

Responsive Web
Mobile First
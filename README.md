<p align="center">
  <img src="readme_img/banner.jpg" alt="音擬而起 OnomaRise — 你會唱《小星星》，但你「看」過它嗎？" width="100%">
</p>

<h1 align="center">音擬而起 OnomaRise</h1>

<p align="center">
  <strong>讓抽象的音樂理論，直觀可見。</strong><br>
  一套結合<b>音訊辨識</b>、<b>樂譜辨識</b>、<b>調性網路（Tonnetz）</b>與<b>互動樂理教材</b>的音樂學習輔助網站。
</p>

<p align="center">
  <a href="https://onoma-rise.onrender.com"><strong>🎵 線上體驗 onoma-rise.onrender.com</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB">
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white">
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E">
  <img src="https://img.shields.io/badge/Tone.js-F734D7?style=for-the-badge">
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white">
  <img src="https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white">
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white">
</p>

<p align="center">
  115 學年度科技系畢業專題<br>
  指導教授：蔡芸琤 教授、林坤誼 教授
</p>

---

## 🎬 宣傳影片

### 完整版（69 秒）：從音訊辨識、樂譜辨識到樂理測驗

https://github.com/user-attachments/assets/017d085b-22db-435d-afd1-bf84ae36ac43

### 循環版（46 秒）：聽・讀・看・懂・練

https://github.com/user-attachments/assets/689d5544-2b0e-4fb4-b78c-2a4f9b158a6d

---

## 目錄

- [為什麼需要 OnomaRise？](#-為什麼需要-onomarise)
- [聽・讀・看・懂・練](#-聽讀看懂練)
- [核心功能](#-核心功能)
- [使用者測試與改版](#-使用者測試與改版)
- [系統架構與技術](#-系統架構與技術)
- [主視覺設計](#-主視覺設計)
- [本機啟動](#-本機啟動)
- [專案結構](#-專案結構)
- [限制與未來發展](#-限制與未來發展)
- [團隊成員](#-團隊成員)

---

## | 為什麼需要 OnomaRise？

<p align="center"><img src="readme_img/problem.jpg" width="85%"></p>

音樂學習同時牽涉聲音、記譜與樂理。初學者常常能背出「C 大三和弦是 C、E、G」，卻沒辦法把**聽到的聲音**、**看到的樂譜**和**背後的樂理結構**連在一起：

- 聽到一首歌，判斷不出裡面的音和和弦
- 看得懂音符，卻看不出整段的和聲走向
- 背得出名詞，卻在真實的音樂裡認不出來

我們比較了 Chrome Music Lab、Musicca、NiceChord 等學習網站：有的互動和視覺效果好，但缺少系統性的知識；有的有完整教材，卻沒有互動，也不能從實際音檔或樂譜來分析音樂。而且在我們比較過的工具中，**還沒有任何一個用調性網路作為學習媒介**。

| 問題 | 傳統情境 | OnomaRise 的做法 |
|:--|:--|:--|
| 樂理概念抽象 | 名詞、音程與和弦關係需要大量記憶 | 以鍵盤、五線譜、Tonnetz 與互動圖形多元呈現 |
| 聽覺與理論分離 | 聽見聲音後，不易判斷音符、和弦與調性 | 以音訊辨識把聲音轉成可視化資料 |
| 音樂媒介分散 | 音檔、樂譜、教材分散在不同工具 | 在同一平台整合音訊、樂譜與學習內容 |
| 學習起點不明 | 使用者基礎差異大 | 以前測結果推薦該從哪個主題開始 |
| 缺乏持續回饋 | 讀完教材，不知道自己學會多少 | 以主題測驗與個人頁記錄學習進度 |

**目標對象：** 音樂初學者、沒有受過完整樂理訓練的創作者、需要可視化教材的音樂教學者，以及對音樂科技有興趣的跨域學習者。

---

## | 聽・讀・看・懂・練

<p align="center"><img src="readme_img/five-steps.jpg" width="85%"></p>

OnomaRise 把「分析工具」和「學習介面」連在同一個網站裡，分成**調性網路**與**樂理知識**兩條使用路徑：

| | 功能 | 你可以做什麼 |
|:--:|:--|:--|
| **聽** | 音訊辨識 | 丟進一首歌，看見每個音和和弦 |
| **讀** | 樂譜辨識 | 上傳一張鋼琴譜，它就能被播放 |
| **看** | 調性網路 | 用點、線、面看見音與和弦的變化 |
| **懂** | 互動樂理 | 6 大主題、16 個章節的互動教材，Onoma 一路陪著你 |
| **練** | 前測、測驗、學習紀錄 | 先找到起點，再看見自己的進步 |

---

## | 核心功能

### 1. 音訊辨識與和聲分析（聽）

上傳音檔（一般伴奏、和弦或複音音樂都可以），系統會解析出音符、和弦與調性，並分成三個層次呈現：

- **音符層**：播放器可切換原音或合成音，**Melody Window** 顯示目前的音名、時間與音高
- **和弦層**：把同時發聲的音整理成和弦片段，即時顯示目前和弦、推測調性與可信度，右側 **Melody Timeline** 同步顯示這段時間的音
- **調性層**：播放時，下方的調性網路同步亮起對應的音與和弦

<p align="center"><img src="readme_img/audio-recognition.jpg" width="85%"></p>
<p align="center"><img src="readme_img/MD.gif" width="85%"></p>

### 2. 樂譜辨識與互動播放（讀）

上傳 PNG 或單頁 PDF 的印刷五線譜，系統會辨識音符與記譜資訊，輸出 **MusicXML** 與 **MIDI**：

- 以 OpenSheetMusicDisplay 排版五線譜，用取樣鋼琴音色播放，並處理速度、力度、漸強漸弱、裝飾音、反覆與延長記號
- 五線譜游標、調性網路、旋律時間軸與和聲時間軸**同步**移動，點擊樂譜或時間軸可以直接跳到那個位置
- 推測全曲調性，依上下譜表同時發聲的音判斷和弦與轉位，顯示和弦名稱與羅馬數字級數

<p align="center"><img src="readme_img/score-recognition.jpg" width="85%"></p>

### 3. 調性網路 Tonnetz（看）

傳統鍵盤把音由低到高排成一條線，很適合彈奏，卻看不出和弦之間共用了哪些音。**Tonnetz** 依完全五度與大三度把音排成網格，相鄰的三個音就是一個大三或小三和弦：

- 《小星星》的三個和弦（IV、I、V），就是網格上三個相鄰的三角形
- 把三角形「翻過去」，C 大三和弦就變成 C 小三和弦，《小星星》就變憂傷了（P 轉換）
- 提供 Basic／Parallel／Leittonwechsel／Relative 四種模式，點擊節點、邊或三角形都能聽到聲音
- 可以直接用電腦鍵盤彈奏，並調整 Octave 與 Sustain

<p align="center">
  <img src="readme_img/tonnetz-twinkle.jpg" width="49%">
  <img src="readme_img/tonnetz-p-transform.jpg" width="49%">
</p>
<p align="center"><img src="readme_img/MT.gif" width="85%"></p>

<details>
<summary>調性網路鍵盤快捷鍵</summary>
<p align="center"><img src="readme_img/tonnetz-keyboard.jpg" width="70%"></p>
</details>

### 4. 雙通道互動樂理（懂）

**6 大主題、16 個章節、56 頁互動網頁。** 每一頁都嵌入了鍵盤、五線譜、波形、和弦播放或視覺化工具，讓使用者一邊讀概念、一邊聽、一邊操作。

<p align="center">
  <img src="readme_img/topics.jpg" width="49%">
  <img src="readme_img/chapter-seventh-chords.jpg" width="49%">
</p>
<p align="center"><img src="readme_img/MK.gif" width="85%"></p>

| 主題 | 章節（頁數） |
|:--|:--|
| 聲音的語言系統 | 什麼是音名？（4）／什麼是唱名？（3）／什麼是升降記號？（3） |
| 音高系統 | 聲音的形成（4）／十二平均律（4）／音高集合（4） |
| 音程介紹 | 音程定義（4）／音程性質（3） |
| 音階介紹 | 音階定義（3）／音階類型（7） |
| 和弦介紹 | 三和弦（3）／七和弦（2）／和弦記號與延伸和弦（2） |
| 視覺化工具 | 調性網路（4）／半音圈（3）／五度圈（3） |

<details>
<summary>完整樂理知識架構圖</summary>
<p align="center"><img src="readme_img/樂理知識結構圖.png" width="80%"></p>
</details>

**吉祥物 Onoma 教學引導：** 章節頁面中，發光的 Onoma 可以點擊播放聲音示範（例如用琴鍵播放《小星星》），沒發光的可以打開對話框看小提示。

<p align="center"><img src="readme_img/onoma-guide.jpg" width="85%"></p>

### 5. 前測、主題測驗與學習紀錄（練）

| 前測 | 主題測驗 | 個人頁 |
|:--:|:--:|:--:|
| <img src="readme_img/placement-test.jpg" width="100%"> | <img src="readme_img/topic-quiz.jpg" width="100%"> | <img src="readme_img/profile.jpg" width="100%"> |
| 做完前測，就知道該從哪個主題開始 | 六大主題各有測驗，驗證學習成效與弱點 | 記錄學習完成度、測驗紀錄與喜歡的章節 |

### 6. 支援手機與任何裝置

<p align="center"><img src="readme_img/responsive.jpg" width="85%"></p>

---

## | 使用者測試與改版

<p align="center"><img src="readme_img/user-test.jpg" width="85%"></p>

我們邀請 **30 位**受試者實際使用並填寫回饋問卷，受試者以大專生為主，其中 86.7% 有學習音樂的背景。

- **整體滿意度 4.57 分**（5 分量表），所有受試者都給 4 分以上
- 11 項介面與學習成效題目平均介於 **4.00～4.50 分**；表現最好的是視覺編排（4.50）、快速理解主要功能（4.43）、互動回饋符合預期（4.40）
- 使用前，受試者對 Tonnetz 的熟悉度只有 **1.40 分**，九成從沒接觸過；使用後「對調性網路有更清楚的理解」達 **4.00 分**，調性網路的視覺化也是開放題中最常被提到的喜愛功能
- 學習感受和先備知識幾乎無關（ρ = 0.11），但和探索的功能數（ρ = 0.48）、使用時間（ρ = 0.40）呈中度正相關

根據回饋，我們完成了 **v2.1.0 受試優化**：

| 我們觀察到 | 所以我們 |
|:--|:--|
| 不知道辨識功能要怎麼開始 | 加上調性網路使用引導和 Onoma 說明按鈕 |
| 按下鋼琴鍵聲音會延遲 | 加入載入提示、改用延遲載入 |
| 很多人用手機打開 | 做了全站手機版介面 |
| 上傳的樂譜辨識不出來 | 升級辨識模型，提示上傳鋼琴譜 |
| 背景音樂干擾操作 | 拿掉背景音樂 |
| 部分樂理內容有誤 | 逐頁校正樂理知識 |
| 缺少條款與團隊資訊 | 補上服務條款與隱私、團隊照片、檔案格式與名詞說明 |

> 受試者多為初次短時間使用（約八成在 30 分鐘以內），結果主要反映第一印象與上手難易度，還不足以推論長期學習成效。

---

## | 系統架構與技術

<p align="center"><img src="readme_img/tech-modules.jpg" width="85%"></p>

系統分成三個獨立模組，各自負責一件事：

```text
瀏覽器（React + TypeScript + Vite，Tone.js 發聲）
   ├── 互動樂理頁面、前測與測驗、個人頁
   ├── 調性網路與播放介面
   └── 音訊／樂譜辨識操作
        │
        ▼
Node.js（Express）統一 API
   ├── 帳號密碼／Google OAuth 2.0 登入
   ├── 章節瀏覽、喜歡章節、測驗紀錄 ──→ MongoDB Atlas
   └── 辨識請求代理
        │
        ▼
Python（FastAPI）辨識 API ＋ 背景 worker
   ├── 音訊分析：Basic Pitch 複音轉錄、和弦模板比對、CQT chroma 調性估計
   ├── 樂譜辨識：HOMR 為主，RapidOCR、YOLO 輔助，music21 驗證並輸出 MIDI
   └── 工作佇列：SQLite（本機）／MongoDB + GridFS（正式環境）
```

<details>
<summary>音訊分析流程</summary>

| 階段 | 主要方法 | 輸出 |
|:--|:--|:--|
| 音符轉錄 | Basic Pitch | 音符、MIDI 音高、時間、頻率、信心值 |
| 和弦分析 | 時間窗 + pitch class 分布 + 和弦模板 | 和弦名稱與時間片段 |
| 調性估計 | CQT chroma + 大／小調音高輪廓 | 主音、調式與信心值 |

</details>

<details>
<summary>Tonnetz 幾何表示</summary>

| 方向／結構 | 程式概念 | 音樂意義 |
|:--|:--|:--|
| q 方向 | 每移動一格增加 7 個半音 | 完全五度 |
| r 方向 | 每移動一格增加 4 個半音 | 大三度 |
| 三角形 | 三個相鄰節點 | 大三和弦或小三和弦 |
| 共享邊 | 兩個共同節點 | P／L／R 和弦轉換的判定基礎 |

P、L、R 轉換都保留兩個共同音、只改變第三個音，所以程式只要判斷兩個三角形共用哪一條邊，就能找到鄰近的和弦。

</details>

<details>
<summary>樂譜辨識流程</summary>

| 處理階段 | 主要工作 |
|:--|:--|
| 輸入與前處理 | 驗證 PNG／單頁 PDF、調整尺寸、建立辨識影像 |
| 譜面辨識 | HOMR 為主，OCR／YOLO 輔助 |
| 結構整理 | 修整 MusicXML、補充音樂術語與記譜資訊 |
| 輸出 | MusicXML、MIDI、辨識摘要與診斷資訊 |
| 工作管理 | 背景 worker、進度、取消與逾時處理 |

完整設計見 [`SCORE_RECOGNITION_DESIGN.md`](SCORE_RECOGNITION_DESIGN.md)。

</details>

<details>
<summary>網站頁面架構</summary>
<p align="center"><img src="readme_img/sitemap.png" width="80%"></p>
</details>

**正式環境部署：** 前端與 Node API 部署在 Render，Python 辨識服務部署在 AWS Lightsail（或 Oracle），資料庫使用 MongoDB Atlas。細節見 [`deploy/`](deploy/)；專案理念與研究定位見 [`PROJECT_OVERVIEW.md`](PROJECT_OVERVIEW.md)。

---

## | 主視覺設計

### LOGO
以「音樂結構與調性關係」為視覺核心：中間以鍵盤為主體，象徵音樂創作與操作介面；外圍以六邊形環繞，呼應調性網路的節點結構；音符般的閃亮元素，象徵聲音被觸發與生成的瞬間。依使用情境設計了文字、圖形、圖文組合的有色與無色版本。

<p align="center"><img src="readme_img/logo-variants.jpg" width="85%"></p>

### 主色調
由暖粉向冷藍漸層，兼顧親和感與科技感。

| #DA8F86 | #F0B2DE | #CE97ED | #D0B9D2 | #8BD8F0 | #6DC3F4 | #80A2F2 |
|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| <img src="https://placehold.co/60x60/DA8F86/DA8F86.png"> | <img src="https://placehold.co/60x60/F0B2DE/F0B2DE.png"> | <img src="https://placehold.co/60x60/CE97ED/CE97ED.png"> | <img src="https://placehold.co/60x60/D0B9D2/D0B9D2.png"> | <img src="https://placehold.co/60x60/8BD8F0/8BD8F0.png"> | <img src="https://placehold.co/60x60/6DC3F4/6DC3F4.png"> | <img src="https://placehold.co/60x60/80A2F2/80A2F2.png"> |

### 字體
[思源宋體 Noto Serif TC](https://fonts.google.com/noto/specimen/Noto+Serif+TC)：展現音樂典雅端莊的美感，字庫完整、支援度高，讓中英文介面在各種裝置上保持一致。

### 吉祥物 Onoma
五隻 Onoma 分別代表五位專題成員。它們出現在網站介面、教學引導與宣傳素材中，降低使用者第一次進入系統的陌生感。

<p align="center"><img src="readme_img/mascot.png" width="75%"></p>

<details>
<summary>專題展海報</summary>
<p align="center"><img src="readme_img/poster.jpg" width="60%"></p>
</details>

---

## | 本機啟動

需要 **Node.js 22**、**Python 3.12**。

**1. 安裝前端與 Node 依賴**
```bash
git clone https://github.com/MocuAcqu/onoma-rise.git
cd onoma-rise
npm install
```

**2. 建立 Python 虛擬環境並安裝辨識依賴**

Windows：
```bash
python -m venv venv
.\venv\Scripts\activate
pip install -r python-backend\requirements.txt
```
macOS／Linux：
```bash
python3 -m venv venv
source venv/bin/activate
pip install -r python-backend/requirements.txt
```

**3. 設定環境變數**

依範例檔建立三份設定（`.env` 已被 Git 忽略，請勿提交）：

| 範例檔 | 複製成 | 主要內容 |
|:--|:--|:--|
| `.env.example` | `.env` | `VITE_GOOGLE_CLIENT_ID`；`VITE_API_BASE_URL` 本機可留空 |
| `server/.env.example` | `server/.env` | `MONGO_URI` 等 Node API 設定 |
| `python-backend/.env.example` | `python-backend/.env` | 辨識服務設定，本機用預設值即可 |

所有變數的說明見 [`deploy/ENVIRONMENT.md`](deploy/ENVIRONMENT.md)。

**4. 一次啟動前端、Node API、Python API 與 worker**
```bash
npm run dev:all
```
開啟 http://localhost:5173 。開發時 Vite 會自動分流 `/api`：會員與章節送到 Node（5000 埠），辨識送到 Python（8000 埠）。

<details>
<summary>其他指令</summary>

| 指令 | 用途 |
|:--|:--|
| `npm run dev` | 只啟動前端 |
| `npm run server` | 只啟動 Node API |
| `npm run python-api` | 只啟動 Python 辨識 API |
| `npm run python-worker` | 只啟動樂譜辨識 worker |
| `npm run build` | 正式建置（需設定 `VITE_API_BASE_URL` 與 `VITE_GOOGLE_CLIENT_ID`） |
| `npx vitest run` | 前端單元測試 |

</details>

---

## | 專案結構

<details>
<summary>展開資料夾結構</summary>

```text
onoma-rise/
├── src/                        # 前端（React + TypeScript）
│   ├── features/
│   │   ├── home/               # 首頁
│   │   ├── about/              # 關於我們
│   │   ├── auth/               # 登入（帳密／Google OAuth）
│   │   ├── learning/           # 互動樂理：主題、章節、互動元件、Onoma 導覽
│   │   ├── assessment/         # 前測與主題測驗
│   │   ├── progress/           # 學習進度
│   │   ├── profile/            # 個人頁
│   │   ├── tonnetz/            # 調性網路、音訊／樂譜辨識、播放同步
│   │   └── legal/              # 服務條款與隱私
│   ├── shared/                 # 共用元件、hooks、API
│   ├── assets/images/          # LOGO 與介面圖片
│   ├── App.tsx
│   └── main.tsx                # 路由設定
├── server/                     # Node.js（Express）API：會員、章節、學習紀錄、辨識代理
├── python-backend/             # Python（FastAPI）辨識服務
│   └── tonnze/
│       ├── api/                # 路由與輸入驗證
│       ├── services/           # 音訊、樂譜辨識流程
│       ├── recognition/        # HOMR／OCR／YOLO adapter
│       ├── rules/              # MusicXML 與演奏術語規則
│       ├── repositories/       # SQLite／MongoDB 工作佇列
│       ├── main.py             # FastAPI 入口
│       └── worker.py           # 背景 worker
├── public/                     # 靜態資源（音檔、教材圖片、導覽圖）
├── deploy/                     # Render／Lightsail／Oracle 部署設定
├── docs/                       # 樂譜辨識技術報告、前測題庫
├── readme_img/                 # README 圖片
├── PROJECT_OVERVIEW.md
├── SCORE_RECOGNITION_DESIGN.md
└── package.json
```

</details>

---

## | 限制與未來發展

**目前限制**
- 樂譜辨識品質受影像解析度、傾斜、印刷品質與複雜排版影響
- 調性與和弦是演算法估計，不是唯一正確的分析；目前主要估計全曲調性，尚未可靠處理局部轉調
- 經過音、延留音或複雜聲部可能造成和弦判斷的歧義
- 本系統不是製譜軟體或數位音訊工作站，也不取代教師

**未來發展**
- 研究音樂視覺化對樂理理解的影響，並進行較長期的學習成效評估
- 將音訊與樂譜兩種資料來源共同用於和聲分析
- 探討不同記譜系統如何轉換成可計算、可互動的結構化資料，讓視覺化不只適用於西方五線譜

---

## | 團隊成員

<p align="center"><img src="readme_img/team.jpg" width="85%"></p>

| 成員 | 主要負責 |
|:--|:--|
| <a href="https://github.com/MocuAcqu"><img src="https://github.com/MocuAcqu.png" width="40"></a><br>**邱鈺婷** | 主程式前端架構、樂理知識教學內容設計、介面開發、教學引導、調性網路使用說明、響應式介面、資料庫與後端串接、受試者回饋表單與受試後優化 |
| <a href="https://github.com/Mariannalee"><img src="https://github.com/Mariannalee.png" width="40"></a><br>**李孟潔** | Tonnetz 演算法、音檔辨識功能、調性網路與辨識資料串接、音樂結構研究 |
| <a href="https://github.com/PhoebeLu1011"><img src="https://github.com/PhoebeLu1011.png" width="40"></a><br>**盧姵帆** | Tonnetz 演算法、樂譜辨識研究與開發、樂理知識統整、最後程式整合與部署 |
| <a href="https://github.com/kurakanja"><img src="https://github.com/kurakanja.png" width="40"></a><br>**李佳璇** | 主視覺、UI 元素、動畫互動、網站引導教學、前端實作與測試 |
| <a href="https://github.com/pingxi2299"><img src="https://github.com/pingxi2299.png" width="40"></a><br>**呂雨璇** | 主視覺、前端視覺架構、介面結構與使用流程、前端測試與體驗優化 |

<details>
<summary>參考資料</summary>

- Dmitri Tymoczko (2012). The Generalized Tonnetz. *Journal of Music Theory*, 56(1), 1–52.
- W3C (2021). MusicXML 4.0. W3C Recommendation.
- 何煜琦（2005）。《國中音樂樂理成就測驗之發展》。國立臺灣科技大學技術及職業教育研究所碩士論文。
- [homr](https://github.com/liebharc/homr)：Optical Music Recognition Software
- [RapidOCR](https://github.com/RapidAI/RapidOCR)、[music21](https://web.mit.edu/music21/)、[Basic Pitch](https://github.com/spotify/basic-pitch)、Pillow、pypdfium2
- 好和弦 NiceChord、Musicca、凱斯理 Castaly、Ableton 音樂學習

</details>

<p align="center"><br><strong>音為有你，眾音皆起。</strong></p>

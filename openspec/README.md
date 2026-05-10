# 茶葉蛋漲價追蹤網 - OpenSpec 實作紀錄

## 📋 專案概述

**專案名稱**：茶葉蛋漲價追蹤網  
**開發日期**：2026年5月10日  
**技術棧**：HTML5 + CSS3 + JavaScript + Express.js + SQLite3  
**開發方法**：OpenSpec - 完整紀錄實作過程

---

## 📂 紀錄結構

本資料夾包含以下實作文件：

| 檔案 | 說明 |
|------|------|
| `README.md` | 本檔案，專案總覽 |
| `architecture.md` | 系統架構與技術堆棧設計 |
| `api-spec.md` | 後端 Web API 詳細規格 |
| `database-schema.md` | SQLite 資料庫設計與初始化 |
| `frontend-design.md` | 前端頁面設計與互動邏輯 |
| `implementation-log.md` | 實作日誌與變更歷史 |
| `verification.md` | 測試與驗證記錄 |

---

## 🎯 核心需求

### A. 網站功能 (Spec A)

- **A1** ✅ npm install & npm start 成功啟動
- **A2** ✅ 自訂標題「茶葉蛋漲價追蹤網」+ 引言
- **A3** ✅ 輸入介面：日期、商品名稱、商品價格
- **A4** ✅ 輸入資料儲存到 SQLite + 重新整理仍存在
- **A5** ✅ 表格/清單顯示物價史記錄
- **A6** ✅ 至少 3 筆以上測試資料展示物價變化

### B. 技術架構 (Spec B)

- **B1** ✅ 前端 HTML/CSS/JavaScript（無框架）
- **B2** ✅ 後端 Express.js Web API
- **B3** ✅ SQLite 資料庫儲存資料
- **B4** ✅ 前端 fetch 呼叫 API（GET 與 POST）

---

## 🚀 快速開始

### 環境設置
```bash
cd c:\Users\howar\OneDrive\Desktop\myexpress
npm install
```

### 啟動伺服器
```bash
npm start
```

### 存取網站
開啟瀏覽器訪問：`http://localhost:3000`

---

## 📊 實作功能清單

### 1. 資料輸入 ✅
- [x] 表單包含日期、商品名稱、價格
- [x] 表單驗證
- [x] 送出後寫入 SQLite
- [x] 成功/失敗提示

### 2. 資料查詢 ✅
- [x] 顯示所有物價紀錄（表格格式）
- [x] 簡易搜尋功能（按日期、名稱、價格）
- [x] 即時篩選結果
- [x] 統計資訊（總筆數、平均價格）

### 3. 前端 UI ✅
- [x] 現代化設計（漸層背景）
- [x] 表格條紋背景（Zebra Striping）
- [x] 響應式布局
- [x] 載入動畫
- [x] XSS 防護

### 4. 後端 API ✅
- [x] GET /api/prices - 取得所有資料
- [x] GET /api/prices?q=keyword - 搜尋資料
- [x] POST /api/prices - 新增物價記錄

### 5. 資料庫 ✅
- [x] SQLite 自動初始化
- [x] 環境變數支援（Azure 與本地）
- [x] 初始測試資料（4 筆茶葉蛋價格）
- [x] 資料驗證與過濾

---

## 🔄 實作時程

### Phase 1: 後端基礎 (2026-05-10)
- 建立 Express 伺服器
- 配置 SQLite 資料庫
- 實現基本 API 路由

### Phase 2: 前端與串接 (2026-05-10)
- 建立單頁前端
- 實現 fetch 邏輯
- 表格展示功能

### Phase 3: 功能擴展 (2026-05-10)
- 新增搜尋功能
- 實現資料過濾
- 優化 UI/UX

### Phase 4: 驗證與修正 (2026-05-10)
- 測試資料一致性
- 修正路由配置
- 清理重複資料庫檔案

---

## 📝 設計決策

### 1. 前端框架選擇
**決定**：使用純 HTML/CSS/JavaScript，不使用框架
**原因**：滿足需求規格，避免複雜依賴，易於部署

### 2. 資料庫選擇
**決定**：SQLite3
**原因**：無需單獨服務器，適合小型應用，易於備份

### 3. API 設計
**決定**：RESTful 模式
**原因**：簡潔直觀，易於維護，符合業界標準

### 4. 部署支援
**決定**：支援 Azure 環境變數
**原因**：應對不同部署環境，提高應用可移植性

---

## 🧪 測試驗證

### 資料驗證
✅ 後端 API 返回正確的物價紀錄  
✅ 資料過濾功能正常工作  
✅ 空白資料被正確排除  

### 前端驗證
✅ 頁面載入時自動取得資料  
✅ 搜尋功能實時篩選  
✅ 表單新增記錄後重新整理  

### 資料庫驗證
✅ SQLite 自動建立表格  
✅ 初始資料正確寫入  
✅ 持久化存儲有效  

---

## 📦 專案結構

```
myexpress/
├── app.js                 # Express 應用主檔
├── db.js                  # SQLite 初始化
├── package.json           # 依賴配置
├── bin/
│   └── www               # 啟動指令
├── public/
│   ├── index.html        # 前端主頁
│   ├── images/
│   ├── javascripts/
│   └── stylesheets/
├── routes/
│   ├── index.js          # 首頁路由
│   ├── prices.js         # API 路由
│   └── users.js
├── db/
│   └── data.db           # SQLite 資料庫（自動建立）
└── openspec/             # 本紀錄資料夾
    ├── README.md
    ├── architecture.md
    ├── api-spec.md
    ├── database-schema.md
    ├── frontend-design.md
    ├── implementation-log.md
    └── verification.md
```

---

## 🔗 關聯文件

詳細規格請參閱：
- 架構設計 → [architecture.md](architecture.md)
- API 規格 → [api-spec.md](api-spec.md)
- 資料庫設計 → [database-schema.md](database-schema.md)
- 前端設計 → [frontend-design.md](frontend-design.md)
- 實作日誌 → [implementation-log.md](implementation-log.md)
- 驗證記錄 → [verification.md](verification.md)

---

## ✨ 主要特色

🎨 **現代化設計**
- 紫色漸層背景
- Zebra Striping 表格設計
- 平滑動畫過渡

🔍 **搜尋功能**
- 支援日期搜尋
- 支援商品名稱搜尋
- 支援價格搜尋

📊 **統計功能**
- 總記錄數
- 平均價格

🛡️ **安全性**
- XSS 防護（HTML 轉義）
- 輸入驗證
- SQL 參數化查詢

---

## 📞 聯絡資訊

開發者：ch-loog (howard20403@gmail.com)  
完成日期：2026年5月10日

---

**本文件為 OpenSpec 實作紀錄的總覽，詳細內容請參閱各子文件。**

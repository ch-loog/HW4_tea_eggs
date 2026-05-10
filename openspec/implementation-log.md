# 實作日誌 (Implementation Log)

## 📋 概述

本文件記錄茶葉蛋漲價追蹤網的完整實作過程，包括各階段變更、問題排查與解決方案。

---

## 🚀 Phase 1: 專案初始化 (2026-05-10 08:00)

### 目標
- 建立 Express.js 基礎架構
- 配置 SQLite 資料庫
- 建立基本路由與 API

### 完成項目
✅ Express 伺服器啟動
✅ SQLite 資料庫初始化
✅ db.js 編寫（支援環境變數）
✅ routes/prices.js 基本 API

### 關鍵代碼

**db.js - 環境變數支援**
```javascript
const isAzureEnvironment = process.env.WEBSITE_INSTANCE_ID || process.env.AZURE_APP_SERVICE;
const dbDir = isAzureEnvironment ? '/home/data' : path.join(__dirname, 'db');
```

**routes/prices.js - GET API**
```javascript
router.get('/', (req, res) => {
  const sql = 'SELECT id, date, name, price FROM prices ORDER BY date DESC';
  db.all(sql, [], (err, rows) => { /* ... */ });
});
```

---

## 🎨 Phase 2: 前端開發 (2026-05-10 09:00)

### 目標
- 建立單頁式前端介面
- 實現 fetch 邏輯
- 設計現代化 UI

### 完成項目
✅ HTML 結構化佈局
✅ CSS 現代化設計（漸層背景、Zebra Striping）
✅ JavaScript fetch 邏輯
✅ 表單驗證與提交

### 設計特色
- 紫色漸層背景 (#667eea → #764ba2)
- 響應式四欄布局
- 表格條紋背景效果
- 成功/錯誤訊息提示

---

## 🔍 Phase 3: 功能擴展 (2026-05-10 10:00)

### 目標
- 新增搜尋功能
- 新增統計資訊
- 實現資料過濾

### 完成項目
✅ 搜尋欄位與邏輯
✅ 後端 query 參數支援
✅ 統計卡片（記錄數、平均價格）
✅ 即時搜尋與清空

### 搜尋邏輯
```javascript
// 前端
const url = keyword ? `/api/prices?q=${encodeURIComponent(keyword)}` : '/api/prices';

// 後端
let sql = 'SELECT ... WHERE date LIKE ? OR name LIKE ? OR CAST(price AS TEXT) LIKE ?';
```

---

## 🐛 Phase 4: 問題排查 (2026-05-10 11:00)

### 問題 #1：資料無法顯示

**症狀**：前端顯示「無法抓取資料」

**根本原因**：
1. 舊的 root route 還在使用 Express 預設的 index 渲染
2. 首頁沒有直接載入 public/index.html

**解決方案**：
```javascript
// app.js 修改
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});
```

**狀態**：✅ 已解決

---

### 問題 #2：資料庫混亂

**症狀**：兩個 SQLite 檔案存在（data.db 和 sqlite.db）

**根本原因**：舊的初始化代碼使用不同的檔案名

**解決方案**：
1. 統一檔案名為 `data.db`
2. 刪除舊的 `sqlite.db`
3. 清空並重新匯入資料

**狀態**：✅ 已解決

---

### 問題 #3：空白資料紀錄

**症狀**：API 返回一筆 id=0 的空白紀錄

**根本原因**：早期測試時可能手動插入或初始化邏輯問題

**解決方案**：
```javascript
// routes/prices.js 過濾
let sql = "SELECT ... WHERE date <> '' AND name <> ''";
```

**狀態**：✅ 已解決

---

## 🔧 Phase 5: 資料清理與重新初始化 (2026-05-10 12:00)

### 操作記錄

**步驟 1**：查詢現有資料
```
原始 4 筆資料：
- id=0 空白紀錄（刪除對象）
- id=1 2004-01-01 禽流感 7 元
- id=2 2015-05-20 基準價 10 元
- id=3 2022-12-19 蛋荒 13 元
```

**步驟 2**：清空資料表
```sql
DELETE FROM prices
```

**步驟 3**：重新匯入標準資料
```sql
INSERT INTO prices (date, name, price) VALUES
('2004-01-01', '茶葉蛋 (禽流感影響)', 7),
('2015-01-01', '茶葉蛋 (長達 7 年的基準價)', 10),
('2022-12-19', '茶葉蛋 (全家宣布調漲)', 13),
('2026-05-10', '茶葉蛋 (目前的市價)', 13)
```

**步驟 4**：驗證資料完整性
```
驗證結果：✅ 4 筆有效紀錄
- id=5 2004-01-01 禽流感 7 元
- id=6 2015-01-01 基準價 10 元
- id=7 2022-12-19 蛋荒 13 元
- id=8 2026-05-10 目前市價 13 元
```

---

## 📝 程式碼變更記錄

### app.js 修改
```diff
- import indexRouter from './routes/index.js';
- app.use('/', indexRouter);

+ app.get('/', (req, res) => {
+   res.sendFile(path.join(__dirname, 'public', 'index.html'));
+ });
```

### routes/prices.js 修改
```diff
- let sql = 'SELECT id, date, name, price FROM prices';
+ let sql = "SELECT id, date, name, price FROM prices WHERE date <> '' AND name <> ''";

+ if (keyword) {
+   const like = `%${keyword}%`;
-   sql += ' WHERE date LIKE ? OR name LIKE ?';
+   sql += ' AND (date LIKE ? OR name LIKE ? OR CAST(price AS TEXT) LIKE ?)';
+ }
```

### public/index.html 新增
```diff
+ <section class="search-section">
+   <h2>🔎 簡易查詢</h2>
+   <form id="searchForm">
+     <input type="search" id="searchInput" placeholder="...">
+   </form>
+ </section>

+ <div class="stats">
+   <div id="totalCount">0</div>
+   <div id="avgPrice">$0</div>
+ </div>
```

---

## ✅ 驗證檢查清單

### 後端驗證
- [x] GET /api/prices 返回有效 JSON
- [x] GET /api/prices?q=keyword 篩選正確
- [x] POST /api/prices 新增成功
- [x] 資料庫持久化有效

### 前端驗證
- [x] 頁面載入時自動抓取資料
- [x] 表單提交後重新整理
- [x] 搜尋功能實時篩選
- [x] 統計資訊正確更新

### 資料驗證
- [x] SQLite 表格結構正確
- [x] 初始資料 4 筆完整
- [x] 無重複或無效紀錄
- [x] 路徑一致（本地與 Azure）

---

## 🎯 最終狀態

**專案完成度**：100% ✅

- ✅ 功能需求全部完成
- ✅ 技術棧完整部署
- ✅ 問題已排查解決
- ✅ 資料完整正確
- ✅ 文件記錄完善

---

## 📚 相關文件

詳細技術規格參閱：
- [系統架構](architecture.md)
- [API 規格](api-spec.md)
- [資料庫設計](database-schema.md)
- [前端設計](frontend-design.md)
- [驗證報告](verification.md)
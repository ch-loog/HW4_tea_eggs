# 系統架構設計 (Architecture)

## 🏗️ 整體架構圖

```
┌─────────────────────────────────────────────────────────────┐
│                        Client Browser                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  HTML + CSS + JavaScript (Single Page Application)    │  │
│  │  ├─ 表單輸入（日期、名稱、價格）                       │  │
│  │  ├─ 簡易搜尋欄                                         │  │
│  │  ├─ 物價紀錄表格                                       │  │
│  │  └─ 統計資訊展示                                       │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              ↓↑
                         HTTP/JSON
                              ↓↑
┌─────────────────────────────────────────────────────────────┐
│                    Express.js Web Server                     │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  /api/prices (GET)     - 查詢物價                     │  │
│  │  /api/prices?q=...     - 搜尋物價                     │  │
│  │  /api/prices (POST)    - 新增物價                     │  │
│  │  / (GET)               - 提供前端頁面                 │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                              ↓↑
                         SQLite Query
                              ↓↑
┌─────────────────────────────────────────────────────────────┐
│                      SQLite Database                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  prices 表                                            │  │
│  │  ├─ id (INTEGER PK)                                  │  │
│  │  ├─ date (TEXT)                                      │  │
│  │  ├─ name (TEXT)                                      │  │
│  │  └─ price (INTEGER)                                  │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📚 技術堆棧

### 前端層 (Frontend)
| 技術 | 版本 | 用途 |
|-----|------|------|
| HTML5 | - | 頁面結構 |
| CSS3 | - | 樣式與佈局 |
| JavaScript (ES6) | - | 互動邏輯 |
| Fetch API | - | 非同步請求 |

**特性**：
- 單頁應用（SPA）
- 無框架依賴
- 響應式設計
- 漸層背景 + 現代 UI

### 後端層 (Backend)
| 技術 | 版本 | 用途 |
|-----|------|------|
| Node.js | 14+ | 執行環境 |
| Express.js | 4.16.1 | Web 框架 |
| SQLite3 | 6.0.1 | 資料庫驅動 |

**特性**：
- RESTful API
- 中間件管理（JSON 解析、靜態檔案）
- 錯誤處理
- 日誌記錄（Morgan）

### 資料庫層 (Database)
| 技術 | 用途 |
|-----|------|
| SQLite3 | 輕量級關聯式資料庫 |
| File-based | 無需單獨服務器 |

**特性**：
- 自動初始化
- 參數化查詢（SQL Injection 防護）
- 交易支援

---

## 🔄 資料流向

### 1. 頁面首次載入流程
```
Browser 請求 http://localhost:3000
    ↓
Express 收到請求
    ↓
app.js route / → 回傳 public/index.html
    ↓
HTML 載入，JS 執行
    ↓
DOMContentLoaded 事件
    ↓
JavaScript 呼叫 fetch('/api/prices')
    ↓
Express routes/prices.js GET / 
    ↓
查詢 SQLite prices 表
    ↓
返回 JSON 資料 {success, data, count}
    ↓
前端 JavaScript displayTable() 渲染表格
```

### 2. 使用者新增物價記錄流程
```
使用者填寫表單 (日期、名稱、價格)
    ↓
提交表單 (form submit event)
    ↓
JavaScript 驗證輸入
    ↓
fetch('/api/prices', {method: 'POST', body: JSON})
    ↓
Express routes/prices.js POST /
    ↓
驗證 body 參數
    ↓
INSERT INTO prices 表
    ↓
返回 {success, data, id}
    ↓
前端顯示成功訊息
    ↓
重新呼叫 fetch('/api/prices') 更新表格
```

### 3. 使用者搜尋流程
```
使用者在搜尋欄輸入關鍵字
    ↓
JavaScript input/submit 事件
    ↓
fetch('/api/prices?q=keyword')
    ↓
Express 接收 query 參數
    ↓
SQL WHERE date LIKE ? OR name LIKE ? OR price LIKE ?
    ↓
返回篩選後的 JSON 資料
    ↓
前端重新渲染表格
```

---

## 🔧 環境配置

### 開發環境
- **Node.js**：v14 或以上
- **NPM**：v6 或以上
- **Platform**：Windows/Linux/macOS

### 資料庫路徑決策

| 環境 | 環境變數 | 資料庫路徑 |
|-----|---------|---------|
| 本地開發 | 無 | `./db/data.db` |
| Azure | `WEBSITE_INSTANCE_ID` | `/home/data/data.db` |
| Azure | `AZURE_APP_SERVICE` | `/home/data/data.db` |

**實現方式**（db.js）：
```javascript
const isAzureEnvironment = process.env.WEBSITE_INSTANCE_ID || process.env.AZURE_APP_SERVICE;
const dbDir = isAzureEnvironment ? '/home/data' : path.join(__dirname, 'db');
```

---

## 📡 API 層設計

### 路由結構
```
GET  /                    → 提供前端 HTML
GET  /api/prices          → 查詢所有物價
GET  /api/prices?q=...    → 搜尋物價
POST /api/prices          → 新增物價
```

### 錯誤處理
- HTTP 狀態碼：400（請求錯誤）、500（伺服器錯誤）
- 統一 JSON 回應格式：`{success, data/error, count}`
- 日誌記錄到控制台

---

## 💾 資料庫層設計

### 表格結構
```sql
CREATE TABLE prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL
);
```

### 資料驗證
- date：非空字符串
- name：非空字符串
- price：非負整數

### 查詢最佳化
- 按日期倒序排列（新舊資料易於展示）
- WHERE 子句支援多條件搜尋
- 初始化時過濾空白紀錄

---

## 🎯 設計模式

### 1. 單一職責原則 (SRP)
- `db.js`：只負責資料庫連接與初始化
- `routes/prices.js`：只負責 API 邏輯
- `public/index.html`：只負責前端展示與互動

### 2. 前後端分離
- 前端：靜態 HTML + 動態 JavaScript
- 後端：提供 RESTful API
- 通訊：JSON 格式

### 3. 錯誤處理鏈
```
前端驗證 → 後端驗證 → 資料庫操作 → 錯誤捕捉 → 使用者反饋
```

---

## 🔐 安全考慮

### 防御措施
1. **SQL Injection**：使用參數化查詢
2. **XSS**：前端 HTML 轉義
3. **輸入驗證**：後端檢查所有輸入
4. **JSON 中間件**：限制 payload 大小

---

## 📊 效能考量

### 查詢效能
- SQLite 全表掃描（資料量小，可接受）
- WHERE 子句使用 LIKE（適合模糊搜尋）

### 前端效能
- 單頁應用，減少頁面重載
- 非同步 fetch，不阻塞 UI
- 載入動畫提示使用者

### 記憶體使用
- SQLite 記憶體映射（取決於資料量）
- Express 無狀態設計（可水平擴展）

---

## 🚀 可擴展性

### 未來改進
1. **認證機制**：使用者登入功能
2. **分頁功能**：大量資料分頁展示
3. **數據分析**：圖表展示價格趨勢
4. **多語言支援**：i18n 國際化
5. **行動應用**：React Native / Flutter 版本

---

## 📝 技術決策記錄

### 為何選擇 SQLite？
✓ 無需獨立服務器  
✓ 檔案型存儲，易於備份與移植  
✓ 支援 ACID 交易  
✓ Node.js 驅動成熟穩定  

### 為何選擇 Express.js？
✓ 輕量級框架  
✓ 中間件機制靈活  
✓ 路由定義簡潔  
✓ 生態圈廣泛  

### 為何不使用 React/Vue？
✓ 需求簡單，無複雜狀態管理  
✓ 規格要求不使用框架  
✓ 減少依賴，加快部署  
✓ 易於理解與維護  

---

**下一篇**：[API 規格詳細說明](api-spec.md)

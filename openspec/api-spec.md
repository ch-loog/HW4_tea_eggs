# Web API 規格說明 (API Specification)

## 📌 API 概述

本應用提供 RESTful Web API，用於物價資料的查詢與新增。所有請求返回 JSON 格式，遵循統一的回應結構。

**基礎 URL**：`http://localhost:3000` （開發環境）

---

## 📋 回應格式規範

### 成功回應 (2xx)

```json
{
  "success": true,
  "data": [...] 或 {...},
  "count": 4,
  "query": ""
}
```

**欄位說明**：
- `success`：操作是否成功 (boolean)
- `data`：返回的資料（陣列或物件）
- `count`：返回的資料筆數（僅在查詢時）
- `query`：搜尋關鍵字（僅在搜尋時）

### 失敗回應 (4xx/5xx)

```json
{
  "success": false,
  "error": "錯誤訊息"
}
```

---

## 🔍 API 端點詳解

### 1. GET /api/prices
**說明**：取得所有物價紀錄  
**功能**：查詢資料庫中的所有有效物價資料

#### 請求

```bash
GET /api/prices HTTP/1.1
Host: localhost:3000
Content-Type: application/json
```

#### 回應 (200 OK)

```json
{
  "success": true,
  "data": [
    {
      "id": 8,
      "date": "2026-05-10",
      "name": "茶葉蛋 (目前的市價)",
      "price": 13
    },
    {
      "id": 7,
      "date": "2022-12-19",
      "name": "茶葉蛋 (全家宣布調漲)",
      "price": 13
    },
    {
      "id": 6,
      "date": "2015-01-01",
      "name": "茶葉蛋 (長達 7 年的基準價)",
      "price": 10
    },
    {
      "id": 5,
      "date": "2004-01-01",
      "name": "茶葉蛋 (禽流感影響)",
      "price": 7
    }
  ],
  "count": 4,
  "query": ""
}
```

#### 錯誤回應 (500 Internal Server Error)

```json
{
  "success": false,
  "error": "查詢資料庫失敗"
}
```

#### 查詢參數

| 參數 | 類型 | 必需 | 說明 |
|------|------|------|------|
| 無 | - | - | 不支援額外參數 |

---

### 2. GET /api/prices?q=keyword
**說明**：搜尋物價紀錄  
**功能**：根據日期、商品名稱或價格搜尋

#### 請求

```bash
GET /api/prices?q=茶葉蛋 HTTP/1.1
Host: localhost:3000
Content-Type: application/json
```

#### 回應 (200 OK)

```json
{
  "success": true,
  "data": [
    {
      "id": 8,
      "date": "2026-05-10",
      "name": "茶葉蛋 (目前的市價)",
      "price": 13
    },
    {
      "id": 7,
      "date": "2022-12-19",
      "name": "茶葉蛋 (全家宣布調漲)",
      "price": 13
    }
  ],
  "count": 2,
  "query": "茶葉蛋"
}
```

#### 查詢參數

| 參數 | 類型 | 必需 | 說明 |
|------|------|------|------|
| `q` | string | 否 | 搜尋關鍵字（支援日期、名稱、價格） |

#### 搜尋範例

```bash
# 按日期搜尋
GET /api/prices?q=2026

# 按名稱搜尋
GET /api/prices?q=全家

# 按價格搜尋
GET /api/prices?q=13

# 按年份搜尋
GET /api/prices?q=2015
```

#### 搜尋邏輯

```sql
SELECT * FROM prices 
WHERE date LIKE '%keyword%' 
   OR name LIKE '%keyword%' 
   OR price LIKE '%keyword%'
ORDER BY date DESC
```

---

### 3. POST /api/prices
**說明**：新增物價紀錄  
**功能**：將新的物價資料寫入資料庫

#### 請求

```bash
POST /api/prices HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "date": "2026-05-10",
  "name": "全家茶葉蛋",
  "price": 13
}
```

#### 回應 (201 Created)

```json
{
  "success": true,
  "message": "物價紀錄已新增",
  "data": {
    "id": 9,
    "date": "2026-05-10",
    "name": "全家茶葉蛋",
    "price": 13
  }
}
```

#### 錯誤回應

**400 Bad Request** - 缺少必要參數

```json
{
  "success": false,
  "error": "缺少必要參數：date、name、price"
}
```

**400 Bad Request** - 價格無效

```json
{
  "success": false,
  "error": "price 必須為非負數字"
}
```

**500 Internal Server Error** - 資料庫寫入失敗

```json
{
  "success": false,
  "error": "寫入資料庫失敗"
}
```

#### 請求體規格

| 欄位 | 類型 | 必需 | 範例 | 驗證 |
|------|------|------|------|------|
| `date` | string | 是 | "2026-05-10" | YYYY-MM-DD 格式 |
| `name` | string | 是 | "全家茶葉蛋" | 非空字符串 |
| `price` | number | 是 | 13 | 非負整數 |

#### 前端呼叫範例

```javascript
const response = await fetch('/api/prices', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    date: "2026-05-10",
    name: "全家茶葉蛋",
    price: 13
  })
});

const result = await response.json();
if (response.ok && result.success) {
  console.log('新增成功，ID:', result.data.id);
} else {
  console.error('新增失敗:', result.error);
}
```

---

## 🔗 GET / 
**說明**：提供前端首頁  
**功能**：返回 public/index.html 靜態頁面

#### 請求

```bash
GET / HTTP/1.1
Host: localhost:3000
```

#### 回應 (200 OK)

返回 HTML 頁面

---

## 📊 資料型別與驗證

### Date (日期)
- **型別**：TEXT
- **格式**：YYYY-MM-DD
- **範例**：2026-05-10
- **驗證**：前端使用 input[type="date"]

### Name (商品名稱)
- **型別**：TEXT
- **長度**：1-255 字元
- **範例**：茶葉蛋、全家茶葉蛋
- **驗證**：非空字符串

### Price (價格)
- **型別**：INTEGER
- **範圍**：0-32767
- **單位**：新台幣（元）
- **範例**：13
- **驗證**：非負整數

---

## 🛡️ 安全機制

### SQL Injection 防護
使用參數化查詢，所有輸入都通過佔位符：

```javascript
db.all(sql, params, callback);  // params 中的值被自動轉義
```

### 輸入驗證
1. **後端驗證**：檢查必需欄位與型別
2. **型別強制**：price 強制轉為整數 `Math.floor(price)`
3. **過濾機制**：排除空白記錄 `WHERE date <> ''`

### 錯誤訊息
避免洩露內部細節，使用友善的公開錯誤訊息

---

## 📈 效能指標

### 查詢效能

| 操作 | 資料量 | 預期回應時間 |
|------|-------|---------|
| GET /api/prices | 1K 筆 | < 100ms |
| GET /api/prices?q=... | 1K 筆 | < 150ms |
| POST /api/prices | - | < 50ms |

### 吞吐量

| 情況 | 預期容量 |
|------|---------|
| 並發請求 | 100+ req/s |
| 日誌增長 | 1K 筆/天 |

---

## 🔄 HTTP 狀態碼

| 狀態碼 | 說明 | 使用情景 |
|-------|------|---------|
| 200 | OK | 查詢成功 |
| 201 | Created | 新增成功 |
| 400 | Bad Request | 輸入參數不合法 |
| 500 | Internal Server Error | 伺服器/資料庫錯誤 |

---

## 📞 API 測試

### 使用 curl 測試

```bash
# 查詢所有
curl http://localhost:3000/api/prices

# 搜尋
curl "http://localhost:3000/api/prices?q=2026"

# 新增
curl -X POST http://localhost:3000/api/prices \
  -H "Content-Type: application/json" \
  -d '{
    "date": "2026-05-11",
    "name": "便利商店茶葉蛋",
    "price": 13
  }'
```

### 使用 PowerShell 測試

```powershell
# 查詢所有
Invoke-WebRequest -Uri "http://localhost:3000/api/prices" | Select-Object -ExpandProperty Content

# 搜尋
Invoke-WebRequest -Uri "http://localhost:3000/api/prices?q=2026" | Select-Object -ExpandProperty Content

# 新增
$body = @{
    date = "2026-05-11"
    name = "便利商店茶葉蛋"
    price = 13
} | ConvertTo-Json

Invoke-WebRequest -Method Post `
  -Uri "http://localhost:3000/api/prices" `
  -ContentType "application/json" `
  -Body $body | Select-Object -ExpandProperty Content
```

---

## 📝 版本歷史

| 版本 | 日期 | 變更 |
|------|------|------|
| 1.0 | 2026-05-10 | 初始版本，包含查詢與新增功能 |
| 1.1 | 2026-05-10 | 新增搜尋功能與資料過濾 |

---

**下一篇**：[資料庫設計](database-schema.md)

# 資料庫設計 (Database Schema)

## 📊 資料庫概述

- **DBMS**：SQLite 3
- **檔案位置**：
  - 本地開發：`./db/data.db`
  - Azure 環境：`/home/data/data.db`
- **初始化**：應用啟動時自動建立表格與初始資料

---

## 📋 表格結構

### prices 表

**用途**：儲存所有茶葉蛋物價紀錄

#### 建立語句

```sql
CREATE TABLE IF NOT EXISTS prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  date TEXT NOT NULL,
  name TEXT NOT NULL,
  price INTEGER NOT NULL
);
```

#### 欄位定義

| 欄位名 | 型別 | 約束 | 說明 |
|-------|------|------|------|
| `id` | INTEGER | PRIMARY KEY, AUTOINCREMENT | 主鍵，自動遞增 |
| `date` | TEXT | NOT NULL | 日期 (YYYY-MM-DD 格式) |
| `name` | TEXT | NOT NULL | 商品名稱 |
| `price` | INTEGER | NOT NULL | 價格 (新台幣, 元) |

#### 欄位詳細說明

**id**
- 自動遞增序號
- 每筆新紀錄遞增 1
- 不可為 NULL
- 範圍：0 至 9,223,372,036,854,775,807

**date**
- 日期文字
- 格式：YYYY-MM-DD (ISO 8601)
- 例如：2026-05-10
- 不可為空

**name**
- 商品名稱
- 最大 255 字元（實務上不限制）
- 例如："茶葉蛋 (禽流感影響)"
- 不可為空

**price**
- 整數價格
- 單位：新台幣 (元)
- 範圍：0 ~ 32,767 (TINYINT 上限)
- 不接受負數

---

## 📈 初始資料

應用首次啟動時，若 prices 表為空，會自動寫入以下測試資料：

```sql
INSERT INTO prices (date, name, price) VALUES
('2004-01-01', '茶葉蛋 (禽流感影響)', 7),
('2015-01-01', '茶葉蛋 (長達 7 年的基準價)', 10),
('2022-12-19', '茶葉蛋 (全家宣布調漲)', 13),
('2026-05-10', '茶葉蛋 (目前的市價)', 13);
```

| id | date | name | price |
|----|------|------|-------|
| 5 | 2004-01-01 | 茶葉蛋 (禽流感影響) | 7 |
| 6 | 2015-01-01 | 茶葉蛋 (長達 7 年的基準價) | 10 |
| 7 | 2022-12-19 | 茶葉蛋 (全家宣布調漲) | 13 |
| 8 | 2026-05-10 | 茶葉蛋 (目前的市價) | 13 |

---

## 🔍 常用查詢

### 1. 查詢所有紀錄

```sql
SELECT id, date, name, price FROM prices
ORDER BY date DESC;
```

**結果**：按日期倒序返回所有紀錄

### 2. 按關鍵字搜尋

```sql
SELECT id, date, name, price FROM prices
WHERE date LIKE '%2026%' 
   OR name LIKE '%茶葉%' 
   OR CAST(price AS TEXT) LIKE '%13%'
ORDER BY date DESC;
```

**功能**：搜尋日期、名稱、價格包含指定關鍵字的紀錄

### 3. 按日期區間查詢

```sql
SELECT id, date, name, price FROM prices
WHERE date >= '2015-01-01' AND date <= '2026-05-10'
ORDER BY date DESC;
```

**功能**：查詢特定時間段的物價變化

### 4. 統計平均價格

```sql
SELECT AVG(price) as avg_price FROM prices;
```

**結果**：所有物價的平均值

### 5. 統計紀錄數

```sql
SELECT COUNT(*) as total_count FROM prices;
```

**結果**：物價紀錄總數

### 6. 最新與最舊價格

```sql
SELECT * FROM prices WHERE date = (SELECT MIN(date) FROM prices);
SELECT * FROM prices WHERE date = (SELECT MAX(date) FROM prices);
```

### 7. 新增單筆紀錄

```sql
INSERT INTO prices (date, name, price) 
VALUES ('2026-05-11', '全家茶葉蛋', 13);
```

### 8. 刪除特定紀錄

```sql
DELETE FROM prices WHERE id = 5;
```

---

## 🔧 資料庫維護

### 備份資料庫

```bash
# 複製 data.db
cp ./db/data.db ./db/data.db.backup
```

### 重置資料庫

```bash
# 刪除現有資料庫
Remove-Item ./db/data.db

# 重啟應用，將自動重新初始化
npm start
```

### 匯出資料

```bash
# 使用 SQLite CLI
sqlite3 ./db/data.db "SELECT * FROM prices;" > prices.csv
```

### 驗證資料完整性

```bash
# 檢查表格結構
sqlite3 ./db/data.db ".schema prices"

# 檢查資料筆數
sqlite3 ./db/data.db "SELECT COUNT(*) FROM prices;"

# 檢查是否有重複紀錄
sqlite3 ./db/data.db "SELECT date, name, price, COUNT(*) FROM prices GROUP BY date, name, price HAVING COUNT(*) > 1;"
```

---

## 📝 資料驗證規則

### 插入時驗證

| 欄位 | 驗證規則 | 錯誤訊息 |
|------|---------|---------|
| date | 非空、TEXT 型別 | 缺少必要參數：date |
| name | 非空、TEXT 型別 | 缺少必要參數：name |
| price | 非負、INTEGER 型別 | price 必須為非負數字 |

### 前端驗證 (JavaScript)

```javascript
// 日期驗證
if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
  throw new Error('日期格式不正確');
}

// 名稱驗證
if (!name || name.trim() === '') {
  throw new Error('商品名稱不可為空');
}

// 價格驗證
if (typeof price !== 'number' || price < 0) {
  throw new Error('價格必須為非負數字');
}
```

### 後端驗證 (Express)

```javascript
if (!date || !name || price === undefined) {
  return res.status(400).json({
    success: false,
    error: '缺少必要參數：date、name、price'
  });
}

if (typeof price !== 'number' || price < 0) {
  return res.status(400).json({
    success: false,
    error: 'price 必須為非負數字'
  });
}
```

---

## 🔐 安全措施

### SQL 注入防護

✅ **使用參數化查詢**：

```javascript
// 安全 ✓
db.run('INSERT INTO prices (date, name, price) VALUES (?, ?, ?)', 
       [date, name, price], 
       callback);

// 危險 ✗
db.run(`INSERT INTO prices VALUES ('${date}', '${name}', ${price})`, callback);
```

### 資料驗證

✅ **後端強制檢查**：

```javascript
// 強制轉為整數
price = Math.floor(price);

// 檢查非負
if (price < 0) throw new Error('...');
```

### 空白資料過濾

✅ **查詢時排除無效紀錄**：

```sql
WHERE date <> '' AND name <> ''
```

---

## 📊 效能最佳化

### 索引策略

目前因資料量小，未建立索引。若資料增長，可考慮：

```sql
-- 按日期查詢的索引
CREATE INDEX idx_date ON prices(date);

-- 全文搜尋（如果需要）
CREATE INDEX idx_name ON prices(name);
```

### 查詢最佳化

1. **使用 ORDER BY** 時指定欄位
2. **LIKE 查詢** 使用通配符但避免前置通配符
3. **COUNT** 查詢在小表上快速

---

## 🔄 資料變更歷史

| 時間 | 變更內容 | 原因 |
|------|---------|------|
| 2026-05-10 | 首次初始化，插入 4 筆測試資料 | 應用首次啟動 |
| 2026-05-10 | 清空並重新匯入茶葉蛋資料 | 移除重複的空白紀錄 |

---

## 🛠️ 資料庫管理指令

### 使用 Node.js 查詢

```javascript
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./db/data.db');

db.all('SELECT * FROM prices', [], (err, rows) => {
  if (err) console.error(err);
  else console.log(rows);
  db.close();
});
```

### 使用 SQLite CLI

```bash
# 開啟互動式 shell
sqlite3 ./db/data.db

# 查詢所有
> SELECT * FROM prices;

# 查詢統計
> SELECT COUNT(*), AVG(price) FROM prices;

# 匯出 CSV
> .mode csv
> .output prices.csv
> SELECT * FROM prices;
> .quit
```

---

## 📋 表格統計

### 當前狀態

```
表名：prices
欄位數：4
紀錄數：4
檔案大小：~4KB
```

### 成長預測

假設每月新增 10 筆紀錄：

| 月份 | 預計紀錄數 | 預計檔案大小 |
|------|---------|---------|
| 第 1 月 | 4 | 4KB |
| 第 6 月 | 54 | 8KB |
| 第 12 月 | 124 | 12KB |
| 第 60 月 (5 年) | 604 | 60KB |

---

**下一篇**：[前端設計](frontend-design.md)

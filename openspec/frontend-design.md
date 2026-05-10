# 前端設計 (Frontend Design)

## 🎨 設計總覽

- **檔案**：`public/index.html`
- **技術**：HTML5 + CSS3 + Vanilla JavaScript
- **特性**：單頁應用 (SPA)、無框架依賴、完全響應式

---

## 📱 頁面結構

### 整體佈局

```
┌─────────────────────────────────────────────┐
│              Header (標題 + 引言)             │
├─────────────────────────────────────────────┤
│         訊息提示 (成功/錯誤訊息)              │
├─────────────────────────────────────────────┤
│  📝 新增物價記錄 (表單區域)                   │
│  ├─ 日期 | 商品名稱 | 價格 | [新增記錄]     │
│  └─ 時間選擇器 | 文字輸入 | 數字輸入          │
├─────────────────────────────────────────────┤
│  🔎 簡易查詢 (搜尋區域)                      │
│  └─ 關鍵字搜尋欄 | [搜尋]                    │
├─────────────────────────────────────────────┤
│       統計資訊 (兩欄卡片式顯示)               │
│  ├─ 總記錄數：4                              │
│  └─ 平均價格：$11                            │
├─────────────────────────────────────────────┤
│  📊 物價紀錄列表 (表格區域)                   │
│  ├─ 日期 | 商品名稱 | 價格 | 記錄 ID        │
│  ├─ 2026-05-10 | 茶葉蛋(目前市價) | $13 | #8 │
│  ├─ 2022-12-19 | 茶葉蛋(全家調漲) | $13 | #7 │
│  ├─ 2015-01-01 | 茶葉蛋(基準價) | $10 | #6   │
│  └─ 2004-01-01 | 茶葉蛋(禽流感影響) | $7 | #5 │
└─────────────────────────────────────────────┘
```

---

## 🎨 視覺設計

### 色彩方案

| 用途 | 顏色 | 十六進位 |
|------|------|--------|
| 主背景漸層 (起點) | 紫藍色 | #667eea |
| 主背景漸層 (終點) | 紫羅蘭色 | #764ba2 |
| 內容區域背景 | 白色 | #ffffff |
| 表頭背景 | 紫藍色 | #667eea |
| 表頭文字 | 白色 | #ffffff |
| 主文本 | 深灰色 | #333333 |
| 次文本 | 中灰色 | #666666 |
| 表格斑紋 (奇數列) | 淺灰藍 | #f8f9fa |
| 表格斑紋 (偶數列) | 純白 | #ffffff |
| 表格懸停 | 淡紫藍 | #f0f2ff |
| 成功訊息背景 | 淺綠 | #d4edda |
| 成功訊息文字 | 深綠 | #155724 |
| 錯誤訊息背景 | 淺紅 | #f8d7da |
| 錯誤訊息文字 | 深紅 | #721c24 |

### 排版

| 元素 | 字體 | 大小 |
|------|------|------|
| 標題 (h1) | System Font | 2.5em |
| 副標題 (h2) | System Font | 1.3em |
| 標籤 (label) | System Font | 0.95em |
| 正文 | System Font | 1em |

**字體棧**：`-apple-system, BlinkMacSystemFont, 'Segoe UI', 'Microsoft JhengHei', sans-serif`

---

## 🧩 頁面組件

### 1. Header (標題區)

**HTML 結構**：
```html
<header>
  <h1>🥚 茶葉蛋漲價追蹤網</h1>
  <p class="intro">從 5 元到 13 元，茶葉蛋記錄了台灣 20 年來的通膨軌跡。</p>
</header>
```

**功能**：
- 展示網站標題與品牌形象
- 提供背景故事與引言
- 視覺吸引力

**樣式**：
- 居中對齐
- 下邊框（3px #667eea）
- 文字陰影

---

### 2. 訊息區 (Message Box)

**HTML 結構**：
```html
<div class="success-message" id="successMsg"></div>
<div class="error-message" id="errorMsg"></div>
```

**功能**：
- 顯示操作成功/失敗訊息
- 自動隱藏 (3 秒)
- 動畫淡入效果

**JavaScript 邏輯**：
```javascript
function showSuccess(message) {
  successMsg.textContent = message;
  successMsg.classList.add('show');
  setTimeout(() => {
    successMsg.classList.remove('show');
  }, 3000);
}
```

---

### 3. 新增表單 (Add Form)

**HTML 結構**：
```html
<section class="form-section">
  <h2>📝 新增物價記錄</h2>
  <form id="priceForm">
    <div class="form-group">
      <div>
        <label for="date">日期</label>
        <input type="date" id="date" required>
      </div>
      <div>
        <label for="itemName">商品名稱</label>
        <input type="text" id="itemName" placeholder="例：茶葉蛋" required>
      </div>
      <div>
        <label for="price">價格 (元)</label>
        <input type="number" id="price" placeholder="例：10" min="0" required>
      </div>
      <button type="submit">新增記錄</button>
    </div>
  </form>
</section>
```

**功能**：
- 輸入日期（HTML5 date picker）
- 輸入商品名稱
- 輸入價格（數字驗證）
- 提交表單

**布局**：
- 四欄網格（桌面版）
- 單欄網格（行動版）
- 響應式設計

**驗證**：
```javascript
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  const date = dateInput.value;
  const name = itemNameInput.value.trim();
  const price = parseFloat(priceInput.value);
  
  if (!date || !name || isNaN(price) || price < 0) {
    showError('請填入正確的資料');
    return;
  }
  
  // POST 到後端
});
```

---

### 4. 搜尋區 (Search Form)

**HTML 結構**：
```html
<section class="search-section">
  <h2>🔎 簡易查詢</h2>
  <form id="searchForm">
    <div class="form-group" style="grid-template-columns: 1fr auto;">
      <div>
        <label for="searchInput">關鍵字</label>
        <input type="search" id="searchInput" 
          placeholder="輸入日期、商品名稱或價格，例如：茶葉蛋 / 13 / 2022">
      </div>
      <button type="submit">搜尋</button>
    </div>
  </form>
</section>
```

**功能**：
- 輸入搜尋關鍵字
- 支援日期、名稱、價格搜尋
- 即時搜尋與清空功能

**JavaScript 邏輯**：
```javascript
// 提交搜尋
searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  await fetchPrices(searchInput.value.trim());
});

// 清空搜尋時重載所有資料
searchInput.addEventListener('input', async () => {
  if (searchInput.value.trim() === '') {
    await fetchPrices('');
  }
});
```

---

### 5. 統計卡片 (Stats Cards)

**HTML 結構**：
```html
<div class="stats">
  <div class="stat-card">
    <p>總記錄數</p>
    <div class="stat-value" id="totalCount">0</div>
  </div>
  <div class="stat-card">
    <p>平均價格</p>
    <div class="stat-value" id="avgPrice">$0</div>
  </div>
</div>
```

**功能**：
- 顯示物價紀錄總數
- 顯示平均價格
- 隨時更新

**JavaScript 邏輯**：
```javascript
function updateStats(data) {
  const count = data.length;
  totalCountEl.textContent = count;
  
  if (count > 0) {
    const totalPrice = data.reduce((sum, item) => sum + item.price, 0);
    const avgPrice = Math.round(totalPrice / count);
    avgPriceEl.textContent = `$${avgPrice}`;
  } else {
    avgPriceEl.textContent = '$0';
  }
}
```

---

### 6. 物價表格 (Price Table)

**HTML 結構**：
```html
<section class="table-section">
  <h2>📊 物價紀錄列表</h2>
  <div id="tableContainer"></div>
</section>
```

**動態生成**：
```javascript
function displayTable(data) {
  if (!data || data.length === 0) {
    tableContainer.innerHTML = '<div class="empty-message">目前尚無物價紀錄</div>';
    return;
  }

  let html = `
    <div class="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>日期</th>
            <th>商品名稱</th>
            <th>價格 (元)</th>
            <th>記錄 ID</th>
          </tr>
        </thead>
        <tbody>
  `;

  data.forEach(item => {
    html += `
      <tr>
        <td>${item.date}</td>
        <td>${escapeHtml(item.name)}</td>
        <td style="font-weight: bold; color: #667eea;">$${item.price}</td>
        <td>#${item.id}</td>
      </tr>
    `;
  });

  html += `</tbody></table></div>`;
  tableContainer.innerHTML = html;
}
```

**特性**：
- ✅ 表格條紋背景 (Zebra Striping)
- ✅ 懸停效果
- ✅ 響應式排版
- ✅ XSS 防護

---

## 🔄 互動流程

### 頁面載入流程

```
1. HTML 文件載入
   ↓
2. CSS 樣式應用
   ↓
3. JavaScript 執行
   ↓
4. 設定日期預設值（今天）
   ↓
5. DOMContentLoaded 事件觸發
   ↓
6. fetchPrices('') 呼叫
   ↓
7. API 返回初始資料
   ↓
8. displayTable() 渲染表格
   ↓
9. updateStats() 更新統計
```

### 新增物價流程

```
1. 使用者填寫表單
   ↓
2. 提交表單 (submit event)
   ↓
3. 前端驗證輸入
   ↓
4. POST /api/prices 呼叫
   ↓
5. 後端驗證並儲存
   ↓
6. 返回成功訊息
   ↓
7. 前端顯示成功提示
   ↓
8. 清空表單 & 搜尋欄
   ↓
9. 重新呼叫 fetchPrices('')
   ↓
10. 表格重新渲染
```

### 搜尋流程

```
1. 使用者輸入搜尋關鍵字
   ↓
2. 按下搜尋按鈕 或 提交表單
   ↓
3. fetch('/api/prices?q=keyword')
   ↓
4. 後端過濾資料
   ↓
5. 返回篩選結果
   ↓
6. displayTable() 重新渲染
```

---

## 🛡️ 安全機制

### XSS 防護

所有使用者輸入在顯示前都會被轉義：

```javascript
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}
```

使用場景：
```javascript
html += `<td>${escapeHtml(item.name)}</td>`;
```

### 輸入驗證

1. **日期**：使用 HTML5 date input（自動驗證格式）
2. **名稱**：使用 `trim()`（移除首尾空白）
3. **價格**：使用 `min="0"`（HTML 約束 + 後端檢查）

---

## 📱 響應式設計

### 斷點設定

```css
@media (max-width: 768px) {
  .form-group {
    grid-template-columns: 1fr;  /* 從 4 欄變 1 欄 */
  }
}
```

### 適配設備

- ✅ 桌面版（1200px+）：完整四欄布局
- ✅ 平板版（768px-1199px）：部分調整
- ✅ 行動版（<768px）：單欄堆疊

---

## 🎬 動畫效果

### 訊息淡入動畫

```css
@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.success-message.show {
  animation: slideDown 0.3s ease;
}
```

### 載入動畫

```css
@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.loader {
  animation: spin 1s linear infinite;
}
```

### 按鈕互動

```css
button:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
}

button:active {
  transform: translateY(0);
}
```

---

## 📊 效能最佳化

### 前端最佳化
1. **事件委託**：減少事件監聽器
2. **防抖**：搜尋時避免頻繁請求
3. **快取**：利用瀏覽器快取

### 網路最佳化
1. **單一請求**：一次載入所有資料
2. **JSON 序列化**：輕量級資料格式
3. **GZIP 壓縮**：減少傳輸大小

---

## 🧪 測試檢查清單

- [ ] 頁面在不同瀏覽器中正常載入
- [ ] 表單驗證功能正常
- [ ] 新增紀錄後表格更新
- [ ] 搜尋功能正確篩選
- [ ] 成功/錯誤訊息顯示
- [ ] 統計資訊正確計算
- [ ] 行動設備上佈局正常
- [ ] XSS 攻擊被防止

---

**下一篇**：[實作日誌](implementation-log.md)

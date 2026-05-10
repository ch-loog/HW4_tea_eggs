import express from 'express';
import db from '../db.js';

const router = express.Router();

/**
 * GET /api/prices
 * 回傳資料庫中所有的物價紀錄
 */
router.get('/', (req, res) => {
  const keyword = String(req.query.q || '').trim();
  const params = [];
  let sql = "SELECT id, date, name, price FROM prices WHERE date <> '' AND name <> ''";

  if (keyword) {
    const like = `%${keyword}%`;
    sql += ' AND (date LIKE ? OR name LIKE ? OR CAST(price AS TEXT) LIKE ?)';
    params.push(like, like, like);
  }

  sql += ' ORDER BY date DESC, id DESC';

  db.all(sql, params, (err, rows) => {
    if (err) {
      console.error('查詢物價紀錄錯誤：', err.message);
      return res.status(500).json({
        success: false,
        error: '查詢資料庫失敗'
      });
    }
    
    res.json({
      success: true,
      data: rows || [],
      count: (rows || []).length,
      query: keyword
    });
  });
});

/**
 * POST /api/prices
 * 接收日期、名稱、價格並寫入 SQLite
 * 期望 JSON body: { date: "YYYY-MM-DD", name: "茶葉蛋", price: 10 }
 */
router.post('/', (req, res) => {
  const { date, name, price } = req.body;
  
  // 驗證輸入參數
  if (!date || !name || price === undefined) {
    return res.status(400).json({
      success: false,
      error: '缺少必要參數：date、name、price'
    });
  }
  
  // 驗證 price 是否為有效數字
  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({
      success: false,
      error: 'price 必須為非負數字'
    });
  }
  
  const sql = 'INSERT INTO prices (date, name, price) VALUES (?, ?, ?)';
  
  db.run(sql, [date, name, Math.floor(price)], function(err) {
    if (err) {
      console.error('寫入物價紀錄錯誤：', err.message);
      return res.status(500).json({
        success: false,
        error: '寫入資料庫失敗'
      });
    }
    
    res.status(201).json({
      success: true,
      message: '物價紀錄已新增',
      data: {
        id: this.lastID,
        date,
        name,
        price: Math.floor(price)
      }
    });
  });
});

export default router;

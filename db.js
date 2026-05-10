import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import sqlite3 from 'sqlite3';

sqlite3.verbose();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 判斷環境變數 - 檢查是否為 Azure 環境
const isAzureEnvironment = process.env.WEBSITE_INSTANCE_ID || process.env.AZURE_APP_SERVICE;
const dbDir = isAzureEnvironment 
  ? '/home/data' 
  : path.join(__dirname, 'db');

// 確保資料庫目錄存在
fs.mkdirSync(dbDir, { recursive: true });

const dbPath = path.join(dbDir, 'data.db');

const db = new sqlite3.Database(
  dbPath,
  sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE,
  (err) => {
    if (err) {
      console.error('資料庫連接錯誤：', err.message);
      return;
    }
    console.log(`已連接到 SQLite 資料庫：${dbPath}`);
    
    // 初始化資料表
    initializeDatabase();
  }
);

// 初始化資料庫 - 建立 prices 表
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS prices (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      date TEXT NOT NULL,
      name TEXT NOT NULL,
      price INTEGER NOT NULL
    )
  `, (err) => {
    if (err) {
      console.error('建立表格錯誤：', err.message);
      return;
    }
    console.log('✓ prices 表已準備就緒');
    
    // 檢查表格是否為空，若為空則插入測試資料
    checkAndInsertTestData();
  });
}

// 檢查表格是否為空，若為空則插入測試資料
function checkAndInsertTestData() {
  db.get('SELECT COUNT(*) as count FROM prices', [], (err, row) => {
    if (err) {
      console.error('檢查表格資料錯誤：', err.message);
      return;
    }
    
    // 如果表格為空，插入測試資料
    if (row && row.count === 0) {
      console.log('開始插入測試資料...');
      const testData = [
        ['2004-01-01', '茶葉蛋 (禽流感影響)', 7],
        ['2015-01-01', '茶葉蛋 (長達 7 年的基準價)', 10],
        ['2022-12-19', '茶葉蛋 (全家宣布調漲)', 13],
        ['2026-05-10', '茶葉蛋 (目前的市價)', 13]
      ];
      
      let insertedCount = 0;
      
      // 逐個插入資料
      const insertNext = (index) => {
        if (index >= testData.length) {
          console.log('✓ 所有測試資料插入完成！資料庫已就緒。');
          return;
        }
        
        const data = testData[index];
        db.run('INSERT INTO prices (date, name, price) VALUES (?, ?, ?)', data, (err) => {
          if (err) {
            console.error(`插入測試資料 #${index + 1} 錯誤：`, err.message);
          } else {
            console.log(`✓ 已插入測試資料 #${index + 1}：${data[1]} (${data[0]}，價格 $${data[2]})`);
            insertedCount++;
          }
          insertNext(index + 1);
        });
      };
      
      insertNext(0);
    } else {
      console.log(`✓ 資料庫已包含 ${row.count} 筆物價紀錄，跳過測試資料插入`);
    }
  });
}

export default db;

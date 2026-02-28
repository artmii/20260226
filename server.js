// 簡單後端：Node.js + Express（放在 public 資料夾）
const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());

// 靜態檔案就是目前這個資料夾（public）
app.use(express.static(__dirname));

// GET 範例：回傳現在時間
app.get('/api/time', (req, res) => {
  res.json({
    message: '這是後端給前端的資料',
    now: new Date().toLocaleString('zh-TW', { hour12: false })
  });
});

// POST 範例：模擬接收聯絡表單
app.post('/api/contact', (req, res) => {
  const { name, message } = req.body || {};
  console.log('收到聯絡表單：', { name, message });

  res.json({
    ok: true,
    reply: `謝謝你，${name || '訪客'}！已收到你的訊息。`
  });
});

app.listen(PORT, () => {
  console.log(`伺服器已啟動：http://localhost:${PORT}`);
});


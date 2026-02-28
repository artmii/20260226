// 1. 呼叫後端 GET /api/time
document.getElementById('btnGetTime').addEventListener('click', async () => {
  const resultEl = document.getElementById('timeResult');
  resultEl.textContent = '載入中...';

  try {
    const res = await fetch('/api/time');
    const data = await res.json();
    resultEl.textContent = `${data.message}；目前時間：${data.now}`;
  } catch (err) {
    console.error(err);
    resultEl.textContent = '取得時間失敗';
  }
});

// 2. 呼叫後端 POST /api/contact
document.getElementById('btnSend').addEventListener('click', async () => {
  const name = document.getElementById('nameInput').value.trim();
  const message = document.getElementById('messageInput').value.trim();
  const resultEl = document.getElementById('contactResult');
  resultEl.textContent = '送出中...';

  try {
    const res = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, message })
    });
    const data = await res.json();
    resultEl.textContent = data.reply || '已送出';
  } catch (err) {
    console.error(err);
    resultEl.textContent = '送出失敗';
  }
});


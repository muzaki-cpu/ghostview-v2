const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/tiktok', async (req, res) => {
  const { url } = req.query;

  if (!url) {
    return res.status(400).json({ error: 'Link TikTok wajib diisi.' });
  }

  try {
    const apiUrl = `https://www.tikwm.com/api/?url=${encodeURIComponent(url)}`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    if (data.code !== 0 || !data.data) {
      return res.status(404).json({ error: 'Video tidak ditemukan atau link tidak valid.' });
    }

    const video = data.data;
    res.json({
      title: video.title || 'Video TikTok',
      author: video.author?.nickname || video.author?.unique_id || 'Unknown',
      cover: video.cover,
      play: video.play,
      music: video.music
    });
  } catch (err) {
    res.status(500).json({ error: 'Gagal menghubungi server TikTok.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`GhostView berjalan di port ${PORT}`);
});

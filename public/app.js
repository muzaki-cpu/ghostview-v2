const form = document.getElementById('tiktok-form');
const urlInput = document.getElementById('url-input');
const submitBtn = document.getElementById('submit-btn');
const statusEl = document.getElementById('status');
const resultEl = document.getElementById('result');
const titleEl = document.getElementById('video-title');
const authorEl = document.getElementById('video-author');
const videoPlayer = document.getElementById('video-player');
const downloadLink = document.getElementById('download-link');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const tiktokUrl = urlInput.value.trim();
  if (!tiktokUrl) return;

  statusEl.textContent = 'Memuat video...';
  statusEl.style.color = '#8b949e';
  resultEl.classList.add('hidden');
  submitBtn.disabled = true;

  try {
    const res = await fetch(`/api/tiktok?url=${encodeURIComponent(tiktokUrl)}`);
    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error || 'Terjadi kesalahan.');
    }

    titleEl.textContent = data.title;
    authorEl.textContent = `@${data.author}`;
    videoPlayer.src = data.play;
    videoPlayer.poster = data.cover || '';
    downloadLink.href = data.play;

    statusEl.textContent = '';
    resultEl.classList.remove('hidden');
  } catch (err) {
    statusEl.style.color = '#f85149';
    statusEl.textContent = err.message;
  } finally {
    submitBtn.disabled = false;
  }
});

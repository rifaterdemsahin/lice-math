(function () {
  function initEdgeTts() {
    const hero = document.querySelector('.hero .container');
    if (!hero) return;

    const bar = document.createElement('div');
    bar.className = 'tts-bar';
    bar.innerHTML = `
      <button type="button" class="tts-btn" id="tts-toggle">🔊 Read Page Aloud (Edge TTS)</button>
      <select class="tts-select" id="tts-voice" aria-label="Edge TTS Voice">
        <option value="en-GB-SoniaNeural">🇬🇧 Sonia (UK Female)</option>
        <option value="en-GB-LibbyNeural">🇬🇧 Libby (UK Female)</option>
        <option value="en-GB-RyanNeural">🇬🇧 Ryan (UK Male)</option>
      </select>
      <span class="tts-status" id="tts-status"></span>
    `;
    hero.appendChild(bar);

    const toggleBtn = document.getElementById('tts-toggle');
    const voiceSelect = document.getElementById('tts-voice');
    const statusEl = document.getElementById('tts-status');

    let audio = null;
    let objectUrl = null;
    let isPlaying = false;

    function stopAll() {
      if (audio) {
        audio.pause();
        audio.currentTime = 0;
        audio = null;
      }
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
        objectUrl = null;
      }
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      isPlaying = false;
      toggleBtn.textContent = '🔊 Read Page Aloud (Edge TTS)';
      statusEl.textContent = '';
    }

    function getReadableText() {
      const main = document.querySelector('main');
      const title = document.querySelector('.hero h1')?.innerText || '';
      const sub = document.querySelector('.hero .subtitle')?.innerText || '';
      const bodyText = main ? main.innerText : '';
      return `${title}. ${sub}. ${bodyText}`
        .replace(/[\u{1F300}-\u{1FAFF}]/gu, '')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 2400);
    }

    function fallbackSpeech(text) {
      if (!('speechSynthesis' in window)) {
        statusEl.textContent = 'Speech unavailable on this browser.';
        stopAll();
        return;
      }
      statusEl.textContent = 'Using browser voice...';
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-GB';
      utter.onend = stopAll;
      utter.onerror = stopAll;
      isPlaying = true;
      toggleBtn.textContent = '⏹️ Stop Reading';
      window.speechSynthesis.speak(utter);
    }

    toggleBtn.addEventListener('click', async () => {
      if (isPlaying) {
        stopAll();
        return;
      }

      const text = getReadableText();
      if (!text) return;

      isPlaying = true;
      toggleBtn.textContent = '⏹️ Stop Reading';
      statusEl.textContent = 'Generating Edge TTS audio...';

      try {
        const resp = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, voice: voiceSelect.value }),
        });
        if (!resp.ok) throw new Error('Edge TTS HTTP ' + resp.status);
        const blob = await resp.blob();
        if (!isPlaying) return;

        objectUrl = URL.createObjectURL(blob);
        audio = new Audio(objectUrl);
        statusEl.textContent = 'Playing Edge TTS...';
        audio.onended = stopAll;
        audio.onerror = () => fallbackSpeech(text);
        await audio.play();
      } catch (err) {
        if (isPlaying) {
          fallbackSpeech(text);
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEdgeTts);
  } else {
    initEdgeTts();
  }
})();

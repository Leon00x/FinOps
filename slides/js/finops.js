(() => {
  const deck = document.querySelector('#deck');
  const receiptTimers = new WeakMap();

  function selectText(element) {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(element);
    selection.removeAllRanges();
    selection.addRange(range);
    return selection;
  }

  async function copyPrompt(button) {
    const card = button.closest('.practice-prompt');
    const prompt = card.querySelector('.prompt-text');
    const copiedReceipt = card.querySelector('.copy-receipt');
    const fallbackReceipt = card.querySelector('.copy-fallback');
    let copied = false;

    try {
      await navigator.clipboard.writeText(prompt.textContent.trim());
      copied = true;
    } catch {
      const selection = selectText(prompt);
      try {
        copied = document.execCommand('copy');
      } catch {
        // Keep the text selected so the user can copy it with their keyboard.
      }
      if (copied) selection.removeAllRanges();
    }

    copiedReceipt.hidden = !copied;
    fallbackReceipt.hidden = copied;
    clearTimeout(receiptTimers.get(card));
    receiptTimers.set(card, setTimeout(() => {
      copiedReceipt.hidden = true;
      fallbackReceipt.hidden = true;
    }, 3500));
  }

  for (const button of deck.querySelectorAll('[data-copy-prompt]')) {
    button.addEventListener('click', () => void copyPrompt(button));
  }

  const recording = deck.querySelector('[data-recording-src]');
  const slide = recording.closest('.slide');
  const placeholder = recording.querySelector('.recording-placeholder');
  const video = recording.querySelector('video');
  const chapters = Array.from(recording.querySelectorAll('[data-recording-chapter]'));
  const cues = Array.from(recording.querySelectorAll('[data-recording-cue]'));
  const timestamps = chapters.map(chapter => {
    const value = chapter.dataset.recordingTime.trim();
    return value ? Number(value) : NaN;
  });
  let activeChapter = 0;

  function selectChapter(index) {
    if (index === activeChapter) return;
    activeChapter = index;
    for (const [position, chapter] of chapters.entries()) {
      chapter.setAttribute('aria-pressed', String(position === index));
      cues[position].hidden = position !== index;
    }
  }

  function syncChapters() {
    const index = timestamps.findLastIndex(time => time >= 0 && time <= video.currentTime);
    selectChapter(Math.max(0, index));
  }

  for (const [index, chapter] of chapters.entries()) {
    chapter.addEventListener('click', () => {
      if (video.hidden) selectChapter(index);
      else if (timestamps[index] >= 0 && timestamps[index] < video.duration) {
        video.currentTime = timestamps[index];
        syncChapters();
      }
    });
  }

  if (!recording.dataset.recordingSrc) return;

  function pauseWhenAway() {
    if (!slide.classList.contains('active') || document.hidden) video.pause();
  }

  video.addEventListener('loadedmetadata', () => {
    chapters.forEach((chapter, index) => {
      chapter.disabled = !(timestamps[index] >= 0 && timestamps[index] < video.duration);
    });
    placeholder.hidden = true;
    video.hidden = false;
    syncChapters();
  });
  video.addEventListener('error', () => {
    video.hidden = true;
    placeholder.hidden = false;
    chapters.forEach(chapter => { chapter.disabled = false; });
  });
  video.addEventListener('keydown', event => {
    if ([' ', 'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(event.key)) {
      event.stopPropagation();
    }
  });
  video.addEventListener('timeupdate', syncChapters);
  video.addEventListener('seeked', syncChapters);
  document.addEventListener('deckpagechange', pauseWhenAway);
  document.addEventListener('visibilitychange', pauseWhenAway);
  window.addEventListener('beforeprint', () => video.pause());
  if (recording.dataset.recordingPoster) video.poster = recording.dataset.recordingPoster;
  video.src = recording.dataset.recordingSrc;
})();

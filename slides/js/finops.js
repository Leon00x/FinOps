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

  const results = deck.querySelector('.results-layout');
  if (!results) return;

  const panels = Array.from(results.querySelectorAll('.results-panel'));
  const slide = results.closest('.slide');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function stopResultsAnimation() {
    panels.forEach(panel => panel.classList.remove('is-playing'));
  }

  results.addEventListener('click', event => {
    if (!event.target.closest('[data-ops-choice]')) return;
    const panel = panels.find(panel => !panel.hidden);
    stopResultsAnimation();
    if (!panel || reducedMotion.matches) return;
    // Commit the reset so clicking the selected scene can replay it.
    void panel.offsetWidth;
    panel.classList.add('is-playing');
  });

  results.addEventListener('animationend', event => {
    if (event.animationName === 'finops-result-reveal') {
      event.target.closest('.results-panel').classList.remove('is-playing');
    }
  });

  document.addEventListener('deckpagechange', () => {
    if (!slide.classList.contains('active')) stopResultsAnimation();
  });
  reducedMotion.addEventListener('change', stopResultsAnimation);
})();

(function () {
  'use strict';

  const PENDING_TEXT_KEY = 'gemini_reader_pending_text';
  const output = document.getElementById('reader-text');

  function loadContentScript(text) {
    window.__geminiReaderInitialText = text;
    const script = document.createElement('script');
    script.src = 'content.js';
    document.body.appendChild(script);
  }

  function render(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) {
      output.textContent =
        'No text was passed to the reader. Select text on a page or inside a PDF, right click it, then choose Read with Gemini Voice Reader.';
      loadContentScript('');
      return;
    }

    output.textContent = clean;
    loadContentScript(clean);
  }

  if (chrome && chrome.storage && chrome.storage.local && typeof chrome.storage.local.get === 'function') {
    chrome.storage.local.get(PENDING_TEXT_KEY, (result) => {
      const text = result && result[PENDING_TEXT_KEY] ? result[PENDING_TEXT_KEY] : '';
      try {
        chrome.storage.local.remove(PENDING_TEXT_KEY);
      } catch (err) {
        /* ignore cleanup errors */
      }
      render(text);
    });
  } else {
    render('');
  }
})();

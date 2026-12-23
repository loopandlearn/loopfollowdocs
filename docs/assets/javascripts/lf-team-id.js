// Team ID helper on the "Add the App Group" quick guide. The reader types their Apple Developer Team ID
// once; it is filled into every bundle ID and App Group name on the page, and each gets a Copy button.
//
// The Team ID never leaves this browser and is not stored.
//
// Loaded on every page (extra_javascript); it does nothing unless the Team ID box is on the page, and
// runs again after each instant page change.
(() => {
  function setup() {
    const input = document.getElementById('lftid-input');
    if (!input || input.dataset.ready) return;
    input.dataset.ready = '1';
    const hint = document.getElementById('lftid-hint');
    const startHint = hint.textContent;
    const spans = document.querySelectorAll('.lftid');
    const buttons = [];

    document.querySelectorAll('code.lftid-copy').forEach((code) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'lftid-btn';
      b.textContent = 'Copy';
      b.addEventListener('click', () => {
        navigator.clipboard.writeText(code.textContent).then(() => {
          b.textContent = 'Copied';
          setTimeout(() => { b.textContent = 'Copy'; }, 1500);
        });
      });
      code.insertAdjacentElement('afterend', b);
      buttons.push(b);
    });

    function update() {
      const v = input.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
      if (v !== input.value) input.value = v;
      const ok = v.length === 10;
      spans.forEach((s) => { s.textContent = ok ? v : 'TEAMID'; });
      buttons.forEach((b) => { b.disabled = !ok; });
      hint.className = 'lfab-msg' + (ok ? ' ok' : v ? ' err' : '');
      hint.textContent = ok ? 'Filled in everywhere on this page. Use the Copy buttons.'
        : v ? 'A Team ID is exactly 10 letters and digits. You have ' + v.length + '.' : startHint;
    }
    input.addEventListener('input', update);
    update();
  }

  if (window.document$ && window.document$.subscribe) window.document$.subscribe(setup);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup);
  else setup();
})();

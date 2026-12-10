// 深色模式、閱讀進度、閱讀設定、字數與閱讀時間
(function () {
  var root = document.documentElement;
  var saved = localStorage.getItem('theme');
  if (saved) root.dataset.theme = saved;
  else if (matchMedia('(prefers-color-scheme: dark)').matches) root.dataset.theme = 'dark';
  var font = localStorage.getItem('font');
  if (font) root.dataset.font = font;
  var size = localStorage.getItem('size');
  if (size) root.style.setProperty('--body-size', size + 'px');

  document.addEventListener('DOMContentLoaded', function () {
    var toggle = document.querySelector('[data-theme-toggle]');
    if (toggle) toggle.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      localStorage.setItem('theme', next);
    });

    var bar = document.querySelector('.progress');
    if (bar) {
      var update = function () {
        var h = document.documentElement.scrollHeight - innerHeight;
        bar.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + '%';
      };
      addEventListener('scroll', update, { passive: true });
      update();
    }

    var prose = document.querySelector('.prose');
    var countEl = document.querySelector('[data-count]');
    if (prose && countEl) {
      var chars = prose.textContent.replace(/\s/g, '').length;
      countEl.textContent = '約 ' + Math.max(1, Math.round(chars / 400)) + ' 分鐘 · ' + chars.toLocaleString() + ' 字';
    }

    document.querySelectorAll('[data-font-set]').forEach(function (b) {
      var v = b.getAttribute('data-font-set');
      b.classList.toggle('on', (root.dataset.font || 'serif') === v);
      b.addEventListener('click', function () {
        root.dataset.font = v; localStorage.setItem('font', v);
        document.querySelectorAll('[data-font-set]').forEach(function (x) { x.classList.toggle('on', x === b); });
      });
    });
    document.querySelectorAll('[data-size]').forEach(function (b) {
      b.addEventListener('click', function () {
        var cur = parseInt(getComputedStyle(root).getPropertyValue('--body-size')) || 18;
        var next = Math.min(22, Math.max(15, cur + parseInt(b.getAttribute('data-size'))));
        root.style.setProperty('--body-size', next + 'px');
        localStorage.setItem('size', next);
      });
    });
  });
})();

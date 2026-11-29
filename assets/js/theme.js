/* Header controls and the persisted ink/paper preference. */
(function () {
  function init() {
    var root = document.documentElement;
    var button = document.getElementById('theme-toggle');
    var themeColor = document.querySelector('meta[name="theme-color"]');
    var menu = document.querySelector('.masthead-menu');
    var shortcut = document.querySelector('.search-trigger kbd');

    try {
      var saved = localStorage.getItem('redline-theme');
      if (saved === 'paper' || saved === 'ink') root.setAttribute('data-theme', saved);
    } catch (e) {}

    if (button) {
      var label = button.querySelector('.theme-label');
      function paint() {
        var next = root.getAttribute('data-theme') === 'paper' ? 'Ink' : 'Paper';
        label.textContent = next;
        button.setAttribute('aria-label', 'Switch to ' + next.toLowerCase() + ' theme');
        button.title = button.getAttribute('aria-label');
        if (themeColor) themeColor.content = getComputedStyle(root).getPropertyValue('--bg').trim();
      }

      paint();
      button.hidden = false;
      button.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'paper' ? 'ink' : 'paper';
        root.setAttribute('data-theme', next);
        try { localStorage.setItem('redline-theme', next); } catch (e) {}
        paint();
      });
    }

    if (shortcut) {
      var platform = navigator.userAgentData ? navigator.userAgentData.platform : navigator.platform;
      if (!/Mac|iPad|iPhone/i.test(platform)) shortcut.textContent = 'Ctrl K';
    }

    if (menu) {
      var summary = menu.querySelector('summary');
      document.addEventListener('click', function (event) {
        if (menu.open && (!menu.contains(event.target) || event.target.closest('a'))) {
          if (menu.contains(event.target)) summary.focus();
          menu.open = false;
        }
      });
      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && menu.open && menu.contains(document.activeElement)) {
          menu.open = false;
          summary.focus();
        }
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

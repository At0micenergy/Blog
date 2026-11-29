/* Code block controls and copy-link buttons. */
(function () {
  function init() {
    // Add a language label and copy button to each code block.
    document.querySelectorAll('.post-article pre').forEach(function (pre) {
      if (pre.closest('.codeblock')) return;
      var code = pre.querySelector('code');
      var lang = '';
      if (code && code.className) {
        var m = code.className.match(/language-([\w+-]+)/);
        if (m) lang = m[1];
      }
      var wrap = document.createElement('div');
      wrap.className = 'codeblock';
      var bar = document.createElement('div');
      bar.className = 'codeblock-bar';
      var label = document.createElement('span');
      label.textContent = lang || 'Code';
      bar.appendChild(label);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'copy-btn';
      btn.textContent = 'Copy';
      btn.addEventListener('click', function () {
        var text = pre.innerText;
        function ok() { btn.textContent = 'Copied'; btn.classList.add('copied'); setTimeout(function(){ btn.textContent='Copy'; btn.classList.remove('copied'); }, 1600); }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(ok, ok);
        } else {
          var ta = document.createElement('textarea');
          ta.value = text; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); } catch (e) {}
          document.body.removeChild(ta); ok();
        }
      });
      bar.appendChild(btn);
      pre.parentNode.insertBefore(wrap, pre);
      wrap.appendChild(bar);
      wrap.appendChild(pre);
    });

    // Copy-link buttons
    document.querySelectorAll('.copy-link').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var url = btn.getAttribute('data-url') || location.href;
        function ok() { var o = btn.textContent; btn.textContent = 'Copied'; setTimeout(function(){ btn.textContent = o; }, 1600); }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(ok, ok);
        else ok();
      });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

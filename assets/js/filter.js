/* Filter archive entries by tag and collapse the filter list to two rows. */
(function () {
  function init() {
    var bar = document.getElementById('filter-bar');
    var grid = document.getElementById('posts-grid');
    var count = document.getElementById('posts-count');
    if (!bar || !grid || !count) return;

    var cards = Array.from(grid.querySelectorAll('.post-card'));
    var buttons = Array.from(bar.querySelectorAll('.filter-btn'));
    var more = document.getElementById('filter-more');
    var tagsBox = document.getElementById('filter-tags');
    var moreLabel = more.querySelector('.fm-label');

    function paintCount(visible, label) {
      count.textContent = label
        ? visible + ' of ' + cards.length + ' posts · ' + label
        : cards.length + ' posts';
    }

    function recount() {
      var rows = [];
      var shownHeight = 0;
      var hiddenCount = 0;

      buttons.forEach(function (button) {
        var top = button.offsetTop;
        if (rows.indexOf(top) === -1) rows.push(top);
        var overflow = rows.indexOf(top) > 1;
        button.classList.toggle('is-overflow', overflow);
        if (overflow) hiddenCount++;
        else shownHeight = Math.max(shownHeight, top + button.offsetHeight);
      });

      tagsBox.style.setProperty('--filter-rows-height', shownHeight + 'px');
      more.hidden = hiddenCount === 0;
      moreLabel.textContent = bar.classList.contains('open')
        ? 'Show fewer tags'
        : 'Show ' + hiddenCount + ' more tags';
    }

    bar.addEventListener('click', function (event) {
      var button = event.target.closest('.filter-btn');
      if (!button) return;

      buttons.forEach(function (item) {
        var selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });

      var filter = button.dataset.filter;
      var visible = 0;
      cards.forEach(function (card) {
        var tags = (card.dataset.tags || '').split(/\s+/);
        var show = filter === 'all' || tags.indexOf(filter) !== -1;
        card.classList.toggle('is-hidden', !show);
        if (show) visible++;
      });
      paintCount(visible, button.dataset.label);
    });

    more.addEventListener('click', function () {
      var open = bar.classList.toggle('open');
      more.setAttribute('aria-expanded', String(open));
      recount();
    });

    var resizeTimer;
    window.addEventListener('resize', function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(recount, 120);
    });
    if (document.fonts) document.fonts.ready.then(recount);
    bar.hidden = false;
    recount();
    bar.classList.add('is-ready');
    paintCount(cards.length);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

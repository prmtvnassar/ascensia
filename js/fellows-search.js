/* ASCENSIA — FELLOWS SEARCH
   Filters the cards on fellows.html by name or country. */
(function () {
  var input = document.getElementById('searchInput');
  var grid = document.getElementById('fellowsGrid');
  var none = document.getElementById('noResults');
  if (!input || !grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.fellow-card'));

  function fold(s) {
    return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  }

  function filter() {
    var term = fold(input.value.trim());
    var shown = 0;
    cards.forEach(function (card) {
      var hit = term === '' || fold(card.getAttribute('data-search') || '').indexOf(term) !== -1;
      card.classList.toggle('hidden', !hit);
      if (hit) shown++;
    });
    if (none) none.classList.toggle('show', shown === 0);
  }

  input.addEventListener('input', filter);
  filter();
})();

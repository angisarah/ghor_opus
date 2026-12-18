// what-we-do.html — program cards from program-data.js
(function () {
  'use strict';
  const { programs, programCard, reveal } = window.GHOR;
  const grid = document.getElementById('programsGrid');
  grid.innerHTML = programs().map(programCard).join('');
  reveal(grid);
})();

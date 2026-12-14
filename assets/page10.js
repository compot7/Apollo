/* ==========================================================================
   page10.js — интерактив сцены: при нажатии на колесницу с конём он начинает
   бежать, а затем взлетает к солнцу, уменьшаясь вдали.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var chariotGroup = document.getElementById('chariot-group');
  var chariotParts = document.querySelectorAll('.chariot-part');
  var sun = document.getElementById('sun');

  var isLaunched = false;

  function launchChariot() {
    if (!chariotGroup || isLaunched) return;
    isLaunched = true;

    chariotGroup.classList.remove('hover');

    // 1. Сначала конь начинает быстро бежать
    chariotGroup.classList.add('running');

    // 2. Через 0.75 с колесница отрывается от земли и взлетает к солнцу
    setTimeout(function () {
      chariotGroup.classList.remove('running');
      chariotGroup.classList.add('flying');
    }, 750);

    // 3. Когда колесница подлетает к солнцу, оно вспыхивает ярче
    setTimeout(function () {
      if (sun) sun.classList.add('radiant');
    }, 3100);
  }

  chariotParts.forEach(function (part) {
    part.addEventListener('mouseenter', function () {
      if (!isLaunched && chariotGroup) chariotGroup.classList.add('hover');
    });

    part.addEventListener('mouseleave', function () {
      if (chariotGroup) chariotGroup.classList.remove('hover');
    });

    part.addEventListener('click', function () {
      launchChariot();
    });

    part.addEventListener('touchstart', function (e) {
      if (isLaunched) return;
      e.preventDefault();
      launchChariot();
    }, { passive: false });
  });
});
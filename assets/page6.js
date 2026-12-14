/* ==========================================================================
   page6.js — переход на следующую страницу по кнопке «СЛЕДУЮЩИЙ МИФ».
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var nextButton = document.getElementById('undertext');

  if (nextButton) {
    nextButton.addEventListener('click', function () {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'NEXT_PAGE' }, '*');
      }
    });
  }
});
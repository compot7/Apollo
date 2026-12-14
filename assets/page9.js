/* ==========================================================================
   page9.js — интерактив сцены: при нажатии на факел он переходит в руку
   героя, после чего появляется кнопка «СЛЕДУЮЩИЙ МИФ» для перехода дальше.
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var content = document.getElementById('content');
  var torch = document.getElementById('torch');
  var nextButton = document.getElementById('undertext');

  var isTaken = false;

  function takeTorch() {
    if (!torch || isTaken) return;
    isTaken = true;

    torch.classList.add('taken');

    setTimeout(function () {
      if (nextButton) {
        nextButton.classList.add('visible');
        if (content) {
          content.scrollTo({
            top: content.scrollHeight,
            behavior: 'smooth'
          });
        }
      }
    }, 650);
  }

  if (torch) {
    torch.addEventListener('click', function () {
      takeTorch();
    });

    torch.addEventListener('touchstart', function (e) {
      if (isTaken) return;
      e.preventDefault();
      takeTorch();
    }, { passive: false });
  }

  if (nextButton) {
    nextButton.addEventListener('click', function () {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'NEXT_PAGE' }, '*');
      }
    });
  }
});
/* ==========================================================================
   page7.js — интерактив сцены: Дафна медленно бежит на месте,
   при нажатии на Аполлона он тянется за ней рукой, после чего
   появляется кнопка «СЛЕДУЮЩИЙ МИФ».
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var content = document.getElementById('content');
  var apolloGroup = document.getElementById('apollo-group');
  var apolloParts = document.querySelectorAll('.apollo-part');
  var nextButton = document.getElementById('undertext');

  var isReaching = false;
  var hasInteracted = false;

  function triggerReach() {
    if (!apolloGroup || isReaching) return;
    isReaching = true;

    apolloGroup.classList.add('reaching');

    // Возвращаем руку обратно через 1.2 секунды, чтобы можно было нажать снова
    setTimeout(function () {
      apolloGroup.classList.remove('reaching');
      isReaching = false;
    }, 1200);

    // Показываем кнопку «СЛЕДУЮЩИЙ МИФ» после первого клика
    if (!hasInteracted) {
      hasInteracted = true;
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
  }

  apolloParts.forEach(function (part) {
    part.addEventListener('mouseenter', function () {
      if (apolloGroup) apolloGroup.classList.add('hover');
    });

    part.addEventListener('mouseleave', function () {
      if (apolloGroup) apolloGroup.classList.remove('hover');
    });

    part.addEventListener('click', function () {
      triggerReach();
    });

    part.addEventListener('touchstart', function (e) {
      e.preventDefault();
      triggerReach();
    }, { passive: false });
  });

  if (nextButton) {
    nextButton.addEventListener('click', function () {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'NEXT_PAGE' }, '*');
      }
    });
  }
});
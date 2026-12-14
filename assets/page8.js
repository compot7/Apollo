/* ==========================================================================
   page8.js — интерактив сцены: при каждом клике фигура Гиацинта становится
   всё прозрачнее, пока не исчезнет полностью, после чего появляется кнопка
   «СЛЕДУЮЩИЙ МИФ».
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  var content = document.getElementById('content');
  var hyacinthus = document.getElementById('hyacinthus');
  var flower = document.getElementById('hyacinth-flower');
  var nextButton = document.getElementById('undertext');

  // Шаги прозрачности: каждый клик делает фигуру бледнее до полного исчезновения
  var opacitySteps = [0.85, 0.6, 0.38, 0.18, 0];
  var currentStep = 0;

  function fadeHyacinthus() {
    if (!hyacinthus || currentStep >= opacitySteps.length - 1) return;

    currentStep += 1;
    var nextOpacity = opacitySteps[currentStep];
    hyacinthus.style.opacity = String(nextOpacity);

    // Фигура полностью исчезла
    if (nextOpacity === 0) {
      hyacinthus.classList.add('vanished');

      if (flower) {
        flower.classList.add('bloomed');
      }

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

  if (hyacinthus) {
    hyacinthus.addEventListener('click', function () {
      fadeHyacinthus();
    });

    hyacinthus.addEventListener('touchstart', function (e) {
      if (currentStep >= opacitySteps.length - 1) return;
      e.preventDefault();
      fadeHyacinthus();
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
/* ==========================================================================
   page5.js — интерактив сцены: при нажатии на Марсия он роняет флейту,
   опускает голову и руки, после чего появляется кнопка «СЛЕДУЮЩИЙ МИФ».
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  /* ===== Элементы сцены ===== */
  var scene = document.getElementById('scene');
  var content = document.getElementById('content');
  var marsyasParts = document.querySelectorAll('.marsyas-part');
  var marsyasFlute = document.getElementById('marsyas-flute');
  var nextButton = document.getElementById('undertext');

  /* ===== Состояние ===== */
  var isDropped = false;

  /* ===== Звуковая система (MP3 + Web Audio API фолбэк) ===== */
  var AudioContextClass = window.AudioContext || window.webkitAudioContext;
  var audioCtx = null;

  function getAudioContext() {
    if (!audioCtx && AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
    return audioCtx;
  }

  var sounds = {
    drop: new Audio('./assets/audio/flute-drop.mp3')
  };

  function synthFluteDrop() {
    var ctx = getAudioContext();
    if (!ctx) return;

    // 1. Обрывающаяся нота флейты
    var osc = ctx.createOscillator();
    var gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
    osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 0.18);

    gain.gain.setValueAtTime(0.18, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.2);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.2);

    // 2. Деревянный стук падения о пол
    setTimeout(function () {
      var tapOsc = ctx.createOscillator();
      var tapGain = ctx.createGain();
      tapOsc.type = 'triangle';
      tapOsc.frequency.setValueAtTime(190, ctx.currentTime);
      tapOsc.frequency.exponentialRampToValueAtTime(75, ctx.currentTime + 0.12);

      tapGain.gain.setValueAtTime(0.25, ctx.currentTime);
      tapGain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);

      tapOsc.connect(tapGain);
      tapGain.connect(ctx.destination);
      tapOsc.start();
      tapOsc.stop(ctx.currentTime + 0.14);
    }, 520);
  }

  function playDropSound() {
    if (sounds.drop) {
      sounds.drop.currentTime = 0;
      sounds.drop.play().catch(function () {
        synthFluteDrop();
      });
    } else {
      synthFluteDrop();
    }
  }

  /* ===== Интерактив: наведение и клик по Марсию ===== */
  function dropFlute() {
    if (isDropped) return;
    isDropped = true;

    if (scene) {
      scene.classList.remove('marsyas-hover');
      scene.classList.add('marsyas-defeated');
    }

    if (marsyasFlute) {
      marsyasFlute.classList.add('dropped');
    }

    playDropSound();

    // Показ кнопки «СЛЕДУЮЩИЙ МИФ» и плавная прокрутка текста вниз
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
    }, 900);
  }

  marsyasParts.forEach(function (part) {
    part.addEventListener('mouseenter', function () {
      if (!isDropped && scene) scene.classList.add('marsyas-hover');
    });

    part.addEventListener('mouseleave', function () {
      if (scene) scene.classList.remove('marsyas-hover');
    });

    part.addEventListener('click', function () {
      dropFlute();
    });

    part.addEventListener('touchstart', function (e) {
      if (isDropped) return;
      e.preventDefault();
      dropFlute();
    }, { passive: false });
  });

  /* ===== Обработка клика по кнопке «СЛЕДУЮЩИЙ МИФ» ===== */
  if (nextButton) {
    nextButton.addEventListener('click', function () {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage({ type: 'NEXT_PAGE' }, '*');
      }
    });
  }
});
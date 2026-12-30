(function () {
  const fontLink = document.createElement('link');
  fontLink.rel = 'stylesheet';
  fontLink.href = 'https://fonts.googleapis.' + 'com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Lora:ital,wght@0,400;0,600;1,400&display=swap';
  document.head.appendChild(fontLink);
})();

(function () {
  // Добавляем стили анимации ростков автоматически, чтобы они работали на любой странице
  const style = document.createElement('style');
  style.textContent = `
    #sprouts-bg {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;
    }
    .sprout-item {
      position: absolute;
      bottom: -10px;
      transform-origin: bottom center;
      opacity: 0;
      animation: sproutGrowFade var(--dur, 11s) ease-in-out forwards;
    }
    @keyframes sproutGrowFade {
      0% { opacity: 0; transform: translateY(15px) scale(0.45); }
      28% { opacity: 0.24; transform: translateY(0) scale(1); }
      72% { opacity: 0.22; transform: translateY(-6px) scale(1.04); }
      100% { opacity: 0; transform: translateY(-16px) scale(0.95); }
    }
  `;
  document.head.appendChild(style);

  // Находим или создаём контейнер для ростков
  let container = document.getElementById('sprouts-bg');
  if (!container) {
    container = document.createElement('div');
    container.id = 'sprouts-bg';
    container.setAttribute('aria-hidden', 'true');
    document.body.prepend(container);
  }

  const ns = 'http://www.' + 'w3.org/2000/svg';
  const sproutSVGs = [
    `<svg width="46" height="68" viewBox="0 0 46 68" fill="none" xmlns="${ns}">
      <path d="M23 66C23 48 23 34 23 22" stroke="#2D6A44" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M23 36C14 35 7 28 9 20C17 20 22 27 23 36Z" fill="#5F8D37"/>
      <path d="M23 28C32 27 39 20 37 12C29 12 24 19 23 28Z" fill="#76A643"/>
    </svg>`,
    `<svg width="52" height="76" viewBox="0 0 52 76" fill="none" xmlns="${ns}">
      <path d="M26 74C26 54 25 36 26 16" stroke="#2D6A44" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M26 50C16 49 9 42 11 34C19 34 25 41 26 50Z" fill="#5F8D37"/>
      <path d="M26 40C36 39 43 32 41 24C33 24 27 31 26 40Z" fill="#76A643"/>
      <path d="M26 18C21 10 23 4 26 2C29 4 31 10 26 18Z" fill="#8BB836"/>
    </svg>`
  ];

  function spawnSprout() {
    const el = document.createElement('div');
    el.className = 'sprout-item';
    el.innerHTML = sproutSVGs[Math.floor(Math.random() * sproutSVGs.length)];

    const isLeft = Math.random() > 0.5;
    const posPercent = isLeft ? (Math.random() * 16).toFixed(1) : (82 + Math.random() * 15).toFixed(1);
    const bottomOffset = Math.floor(Math.random() * 65);
    const duration = (9 + Math.random() * 5).toFixed(1);

    el.style.left = posPercent + '%';
    el.style.bottom = bottomOffset + 'vh';
    el.style.setProperty('--dur', duration + 's');

    container.appendChild(el);
    setTimeout(() => el.remove(), duration * 1000 + 200);
  }

  spawnSprout();
  setTimeout(spawnSprout, 1300);
  setInterval(spawnSprout, 2600);
})();

// Автоматический типограф: убираем висячие предлоги и союзы во всех текстах и карточках
(function () {
  const regex = /(^|[\s(>«„])(а|в|во|до|за|и|из|к|ко|на|не|ни|но|о|об|от|по|под|при|про|с|со|у|или|для|без|над|через)\s+/gi;
  const selectors = 'p, li, h1, h2, h3, blockquote, .herb-tag, .growbox-point, .disclaimer-scroll';

  document.querySelectorAll(selectors).forEach(el => {
    el.childNodes.forEach(node => {
      if (node.nodeType === 3) {
        node.nodeValue = node.nodeValue.replace(regex, '$1$2\u00A0');
      }
    });
  });
})();

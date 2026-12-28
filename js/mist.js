(function () {
  const bgContainer = document.getElementById('sprouts-bg');
  if (!bgContainer) return;

  const canvas = document.createElement('canvas');
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  bgContainer.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width, height;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  const mistParticles = [];
  const dropParticles = [];

  // Мягкие клубы неонового пара (8 плавных облачков)
  for (let i = 0; i < 8; i++) {
    mistParticles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 90 + Math.random() * 110,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.18 - Math.random() * 0.22,
      life: Math.random() * Math.PI * 2,
      speed: 0.004 + Math.random() * 0.004,
      isLime: i % 2 === 0
    });
  }

  // Лёгкие круглые брызги-искры (18 маленьких капелек)
  for (let i = 0; i < 18; i++) {
    dropParticles.push({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.8 + Math.random() * 3.2,
      vx: (Math.random() - 0.5) * 0.35,
      vy: -0.35 - Math.random() * 0.45,
      life: Math.random() * Math.PI * 2,
      speed: 0.012 + Math.random() * 0.012
    });
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    // 1. Отрисовка тающей неоновой дымки (пара)
    mistParticles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.life += p.speed;

      const alpha = ((Math.sin(p.life) + 1) / 2) * 0.075;

      if (p.y + p.radius < 0) {
        p.y = height + p.radius;
        p.x = Math.random() * width;
      }

      const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
      if (p.isLime) {
        grad.addColorStop(0, `rgba(139, 184, 54, ${alpha})`);
        grad.addColorStop(1, 'rgba(139, 184, 54, 0)');
      } else {
        grad.addColorStop(0, `rgba(26, 115, 72, ${alpha})`);
        grad.addColorStop(1, 'rgba(26, 115, 72, 0)');
      }

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      ctx.fill();
    });

    // 2. Отрисовка круглых светящихся капелек-брызг
    dropParticles.forEach(d => {
      d.x += d.vx + Math.sin(d.life * 1.5) * 0.15;
      d.y += d.vy;
      d.life += d.speed;

      const alpha = ((Math.sin(d.life) + 1) / 2) * 0.38;

      if (d.y + d.radius < 0) {
        d.y = height + 10;
        d.x = Math.random() * width;
      }

      ctx.save();
      ctx.shadowBlur = 10;
      ctx.shadowColor = 'rgba(139, 184, 54, 0.8)';
      ctx.fillStyle = `rgba(164, 214, 67, ${alpha})`;
      ctx.beginPath();
      ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    requestAnimationFrame(animate);
  }

  animate();
})();

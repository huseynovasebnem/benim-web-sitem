const body = document.body;
const themeButton = document.getElementById("themeToggle");
const menuButton = document.getElementById("menuToggle");
const nav = document.getElementById("siteNav");

// Kayıtlı tema tercihini yükle.
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme === "light") {
  body.classList.add("light-mode");
}
updateThemeButton();

function updateThemeButton() {
  if (!themeButton) return;
  themeButton.textContent = body.classList.contains("light-mode") ? "☾" : "☼";
  themeButton.setAttribute("aria-label",
    body.classList.contains("light-mode") ? "Koyu temaya geç" : "Açık temaya geç");
}

if (themeButton) {
  themeButton.addEventListener("click", () => {
    body.classList.toggle("light-mode");
    localStorage.setItem("portfolio-theme",
      body.classList.contains("light-mode") ? "light" : "dark");
    updateThemeButton();
  });
}

// Küçük ekranlarda açılır menü.
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Menüyü kapat" : "Menüyü aç");
    menuButton.textContent = isOpen ? "×" : "☰";
  });
}

// Footer yılını otomatik güncelle.
const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

// İletişim sayfasında e-posta adresini kopyala.
const copyButton = document.getElementById("copyEmail");
if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const email = "huseynovasebnem35@gmail.com";
    const feedback = document.getElementById("copyFeedback");
    try {
      await navigator.clipboard.writeText(email);
      feedback.textContent = "E-posta adresi kopyalandı.";
    } catch {
      feedback.textContent = "Kopyalama desteklenmiyor. E-posta adresini seçerek kopyalayabilirsiniz.";
    }
  });
}


// SH Creative Digital: interactive particle network in the home hero.
(() => {
  const frame = document.getElementById("creativeVisual");
  const canvas = document.getElementById("visualNetwork");
  if (!frame || !canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: 0.5, y: 0.5, active: false };
  let width = 0;
  let height = 0;
  let nodes = [];
  let raf = 0;

  function resize() {
    const rect = frame.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.6);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = Math.max(24, Math.min(48, Math.round(width * height / 6500)));
    nodes = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      phase: index * 0.7,
      size: 0.8 + Math.random() * 1.1
    }));
    draw();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    const px = pointer.x * width;
    const py = pointer.y * height;

    nodes.forEach((node, i) => {
      if (!reducedMotion) {
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;
      }

      const dxPointer = node.x - px;
      const dyPointer = node.y - py;
      const pointerDistance = Math.hypot(dxPointer, dyPointer);
      if (pointer.active && pointerDistance < 115 && !reducedMotion) {
        node.x += (dxPointer / (pointerDistance || 1)) * 0.22;
        node.y += (dyPointer / (pointerDistance || 1)) * 0.22;
      }

      for (let j = i + 1; j < nodes.length; j++) {
        const other = nodes[j];
        const dx = node.x - other.x;
        const dy = node.y - other.y;
        const distance = Math.hypot(dx, dy);
        if (distance < 105) {
          const alpha = (1 - distance / 105) * 0.28;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(210,139,154,${alpha})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      const pulse = reducedMotion ? 1 : 0.72 + Math.sin(performance.now() * 0.0015 + node.phase) * 0.22;
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.size * pulse, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(226,164,179,.78)";
      ctx.shadowBlur = 8;
      ctx.shadowColor = "rgba(166,77,97,.7)";
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    if (!reducedMotion) raf = requestAnimationFrame(draw);
  }

  frame.addEventListener("pointermove", (event) => {
    const rect = frame.getBoundingClientRect();
    pointer.x = (event.clientX - rect.left) / rect.width;
    pointer.y = (event.clientY - rect.top) / rect.height;
    pointer.active = true;
    frame.classList.add("is-active");
  });
  frame.addEventListener("pointerleave", () => {
    pointer.active = false;
    pointer.x = 0.5;
    pointer.y = 0.5;
    frame.classList.remove("is-active");
  });

  window.addEventListener("resize", resize, { passive: true });
  resize();
  if (reducedMotion) return;

  // Pause the animation while the browser tab is not visible.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(raf);
    else { cancelAnimationFrame(raf); raf = requestAnimationFrame(draw); }
  });
})();


// Cinematic fantasy details: cursor aura, light sparks and scroll reveals.
(() => {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;

  // The glow follows the pointer smoothly without changing the existing layout.
  if (!reduceMotion && finePointer) {
    const aura = document.createElement("div");
    aura.className = "pointer-aura";
    aura.setAttribute("aria-hidden", "true");
    document.body.appendChild(aura);

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;
    let lastSpark = 0;

    function animateAura() {
      currentX += (targetX - currentX) * 0.16;
      currentY += (targetY - currentY) * 0.16;
      aura.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = requestAnimationFrame(animateAura);
    }

    window.addEventListener("pointermove", (event) => {
      targetX = event.clientX;
      targetY = event.clientY;
      aura.classList.add("is-visible");

      const now = performance.now();
      if (now - lastSpark > 75) {
        const spark = document.createElement("span");
        spark.className = "pointer-spark";
        spark.setAttribute("aria-hidden", "true");
        spark.style.left = `${event.clientX}px`;
        spark.style.top = `${event.clientY}px`;
        document.body.appendChild(spark);
        spark.addEventListener("animationend", () => spark.remove(), { once: true });
        lastSpark = now;
      }
    }, { passive: true });

    document.addEventListener("pointerleave", () => aura.classList.remove("is-visible"));
    animateAura();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) cancelAnimationFrame(frame);
      else { cancelAnimationFrame(frame); frame = requestAnimationFrame(animateAura); }
    });
  }

  // Reveal content as it enters the viewport.
  const revealTargets = document.querySelectorAll(
    ".hero-copy, .hero-visual, .intro-strip, .home-about, .page-title, " +
    ".about-layout, .values-section, .projects-grid, .project-note, .contact-card"
  );
  if (revealTargets.length && !reduceMotion && "IntersectionObserver" in window) {
    document.body.classList.add("reveal-ready");
    revealTargets.forEach((element) => element.classList.add("reveal-on-scroll"));
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-revealed");
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    revealTargets.forEach((element) => observer.observe(element));
  }
})();
// FANTASTİK TEMA DEĞİŞİM EFEKTİ
const magicThemeButton = document.getElementById("themeToggle");

if (magicThemeButton) {
  magicThemeButton.addEventListener("click", (event) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const magic = document.createElement("div");
    magic.className = "theme-magic";

    magic.style.setProperty("--magic-x", `${event.clientX}px`);
    magic.style.setProperty("--magic-y", `${event.clientY}px`);

    document.body.appendChild(magic);

    // Ekrana yayılan küçük yıldızlar
    for (let i = 0; i < 24; i++) {
      const star = document.createElement("span");

      star.className = "magic-star";
      star.textContent = "";

      star.style.left = `${Math.random() * 100}%`;
      star.style.top = `${Math.random() * 100}%`;
      star.style.animationDelay = `${Math.random() * 0.35}s`;

      magic.appendChild(star);
    }

    magic.addEventListener("animationend", () => {
      magic.remove();
    }, { once: true });
  });
}

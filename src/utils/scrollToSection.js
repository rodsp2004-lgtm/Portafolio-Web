const SCROLL_DURATION = 800; // Duración y curva definidas en el prototipo de Figma.

const easeInOutCubic = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

const getMaxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

let cancelCurrentScroll = () => {};

function animateScrollTo(section) {
  cancelCurrentScroll();

  const startY = window.scrollY;
  const startTime = performance.now();
  const interruptions = new AbortController();
  let frame = 0;

  cancelCurrentScroll = () => {
    cancelAnimationFrame(frame);
    interruptions.abort();
  };

  // Si la persona se desplaza por su cuenta, la animación cede el control.
  ['wheel', 'touchstart', 'keydown'].forEach((eventName) => {
    window.addEventListener(eventName, cancelCurrentScroll, {
      passive: true,
      signal: interruptions.signal,
    });
  });

  const step = (now) => {
    const progress = Math.min((now - startTime) / SCROLL_DURATION, 1);
    const sectionY = section.getBoundingClientRect().top + window.scrollY;
    const targetY = Math.min(sectionY, getMaxScroll());
    window.scrollTo(0, startY + (targetY - startY) * easeInOutCubic(progress));

    if (progress < 1) frame = requestAnimationFrame(step);
    else interruptions.abort();
  };
  frame = requestAnimationFrame(step);
}

/**
 * Lleva la vista y el foco del teclado a una sección. El desplazamiento es
 * siempre suave, por decisión de diseño, salvo con `animated: false`.
 */
export function scrollToSection(sectionId, { animated = true } = {}) {
  const section = document.getElementById(sectionId);
  if (!section) return;

  section.focus({ preventScroll: true });

  if (animated) animateScrollTo(section);
  else section.scrollIntoView();
}

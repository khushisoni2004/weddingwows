(() => {
  const start = () => {
    document.querySelectorAll('video').forEach(video => {
      video.loop = true;
      video.muted = true;
      video.playsInline = true;
      video.preload = 'auto';
    });
    const observer = new IntersectionObserver(entries => entries.forEach(({ target, isIntersecting }) => {
      if (!isIntersecting) { target.pause(); return; }
      if (!target.src && target.dataset.src) target.src = target.dataset.src;
      target.play().then(() => target.classList.add('ready')).catch(() => {});
    }), { threshold: 0.15 });
    document.querySelectorAll('.hero-video, .event-portrait video').forEach(video => observer.observe(video));
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();

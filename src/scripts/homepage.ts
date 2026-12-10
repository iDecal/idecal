document.querySelectorAll<HTMLImageElement>('img[data-home-fallback]').forEach(image => {
  const fallback = () => {
    if (image.dataset.fallbackActive) return;
    const src = image.dataset.homeFallback;
    if (src) { image.dataset.fallbackActive = 'true'; image.removeAttribute('srcset'); image.src = src; }
  };
  image.addEventListener('error', fallback);
  if (image.complete && !image.naturalWidth) fallback();
});

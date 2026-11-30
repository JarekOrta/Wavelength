// Scales the embedded prototype (designed at 390px wide) to fit the phone mockup.
const APP_WIDTH = 390;
document.querySelectorAll('.phone-embed').forEach((frame) => {
  const fit = () => frame.style.setProperty('--s', String(frame.clientWidth / APP_WIDTH));
  fit();
  new ResizeObserver(fit).observe(frame);
});

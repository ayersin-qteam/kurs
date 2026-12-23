// Видео загружается только после нажатия: страница открывается быстро и на слабом интернете
let active; // включено одно видео, остальные возвращаются к обложке
for (const box of document.querySelectorAll('.player[data-video]')) {
  const cover = [...box.childNodes];
  box.querySelector('.play').addEventListener('click', (e) => {
    e.preventDefault();
    active?.();
    const f = document.createElement('iframe');
    f.src = `https://www.youtube-nocookie.com/embed/${box.dataset.video}?autoplay=1&rel=0`;
    f.title = box.dataset.title;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    box.replaceChildren(f);
    f.focus();
    active = () => box.replaceChildren(...cover);
  });
}
// Пока YouTube обрабатывает новое видео, кадра из него нет и приходит серая заглушка 120×90: берём обычную обложку
for (const img of document.querySelectorAll('img[src$="/hq2.jpg"]')) {
  const check = () => { if (img.naturalWidth === 120) img.src = img.src.replace('hq2.jpg', 'hqdefault.jpg'); };
  if (img.complete) check(); else img.addEventListener('load', check, { once: true });
}

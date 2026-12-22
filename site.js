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

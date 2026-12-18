(() => {
  const gallery = document.querySelector('.hike-gallery');
  const viewer = document.querySelector('.hike-viewer');
  const large = viewer.querySelector('img');
  const photos = [...gallery.querySelectorAll('a')];
  let index = 0;
  function enlarge() {
    large.src = photos[index].href;
    large.alt = photos[index].firstElementChild.alt;
  }
  function move(step) {
    const focused = photos[index] === document.activeElement;
    photos[index].hidden = true;
    index = (index + step + photos.length) % photos.length;
    photos[index].hidden = false;
    if (focused) photos[index].focus({preventScroll:true});
    if (viewer.open) enlarge();
    for (const count of document.querySelectorAll('.hike-count')) {
      count.textContent = (index + 1) + ' / ' + photos.length;
    }
  }
  for (const panel of [gallery, viewer]) {
    panel.querySelector('.hike-prev').onclick = () => move(-1);
    panel.querySelector('.hike-next').onclick = () => move(1);
    panel.onkeydown = event => {
      if (event.key === 'ArrowLeft') move(-1);
      if (event.key === 'ArrowRight') move(1);
    };
    let start;
    panel.addEventListener('touchstart', e => {
      start = e.touches.length === 1 ? e.touches[0] : null;
    }, {passive:true});
    panel.addEventListener('touchend', e => {
      if (!start) return;
      const dx = e.changedTouches[0].clientX - start.clientX;
      const dy = e.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
        if (e.cancelable) e.preventDefault();
        move(dx < 0 ? 1 : -1);
      }
    }, {passive:false});
  }
  gallery.addEventListener('click', e => {
    if (!e.target.closest('a') || !viewer.showModal) return;
    e.preventDefault();
    enlarge();
    viewer.showModal();
  });
  viewer.onclick = e => {
    if (!e.target.closest('.hike-prev,.hike-next')) viewer.close();
  };
  viewer.onclose = () => photos[index].focus({preventScroll:true});
})();

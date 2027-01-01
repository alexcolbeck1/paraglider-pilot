// Opens gallery images in a full-screen viewer. The browser's own <dialog>
// handles Escape, keeping focus inside, and returning it on close.
(function () {
  const links = [...document.querySelectorAll('.gallery a')];
  const viewer = document.querySelector('.viewer');
  if (!viewer || !viewer.showModal) return;

  const image = viewer.querySelector('img');
  const count = viewer.querySelector('.viewer-count');
  const caption = viewer.querySelector('.viewer-caption');
  const announcement = viewer.querySelector('[aria-live]');
  let current = 0;

  function show(index) {
    current = (index + links.length) % links.length;
    const link = links[current];
    const text = link.parentElement.querySelector('figcaption');
    image.src = link.href;
    image.alt = link.querySelector('img').alt;
    count.textContent = `${current + 1} of ${links.length}`;
    caption.innerHTML = text ? text.innerHTML : '';
  }

  // Tells screen reader users which image they have moved to
  function move(step) {
    show(current + step);
    announcement.textContent = `Image ${count.textContent}: ${image.alt}`;
  }

  viewer.querySelector('.viewer-nav').hidden = links.length < 2;

  links.forEach((link, index) => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      // Leave "open in new tab" clicks alone
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      announcement.textContent = '';
      show(index);
      viewer.showModal();
    });
  });

  viewer.addEventListener('click', event => {
    const action = event.target.dataset.action;
    if (action === 'close') viewer.close();
    if (action === 'previous') move(-1);
    if (action === 'next') move(1);
  });

  viewer.addEventListener('keydown', event => {
    if (links.length < 2) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  });
})();

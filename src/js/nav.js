// Mobile navigation: a disclosure button that shows and hides the menu.
// The open/closed state lives in aria-expanded, which the CSS also uses,
// so what screen readers announce always matches what is on screen.
(function () {
  var button = document.querySelector('.menu-button');
  var menu = document.getElementById('nav-menu');
  if (!button || !menu) return;

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.textContent = open ? 'Close' : 'Menu';
  }

  button.addEventListener('click', function () {
    setOpen(button.getAttribute('aria-expanded') !== 'true');
  });

  // Escape closes the menu and returns focus to the button
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
})();

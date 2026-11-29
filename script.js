// nabbe.me: small enhancements. Everything on the page still works without this file.

(() => {
  // Footer year
  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Give the navigation a backdrop once the page has scrolled
  const nav = document.querySelector('.nav');
  if (nav) {
    const update = () => nav.classList.toggle('is-stuck', window.scrollY > 8);
    update();
    window.addEventListener('scroll', update, { passive: true });
  }

  // Screenshot switcher
  document.querySelectorAll('[data-gallery]').forEach((gallery) => {
    const shots = gallery.querySelectorAll('[data-shot]');
    const buttons = gallery.querySelectorAll('[data-show]');

    buttons.forEach((button) => {
      button.addEventListener('click', () => {
        const name = button.dataset.show;
        shots.forEach((img) => {
          const active = img.dataset.shot === name;
          img.classList.toggle('is-active', active);
          if (active) img.removeAttribute('aria-hidden');
          else img.setAttribute('aria-hidden', 'true');
        });
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
      });
    });
  });

  // Copy the email address
  const copy = document.querySelector('[data-copy]');
  const status = document.querySelector('[data-copy-status]');
  if (copy && navigator.clipboard && window.isSecureContext) {
    const label = copy.textContent;
    let timer;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        copy.textContent = 'Copied';
        if (status) status.textContent = 'Email address copied';
      } catch {
        copy.textContent = 'Couldn’t copy';
        if (status) status.textContent = 'Couldn’t copy the email address. Select it above instead.';
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        copy.textContent = label;
        if (status) status.textContent = '';
      }, 2200);
    });
  }
})();

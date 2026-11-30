// 1. Footer year updates itself
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 2. Live date and time in the hero (home page only)
const dateEl = document.getElementById('date');
const timeEl = document.getElementById('time');

if (dateEl && timeEl) {
  const tick = () => {
    const now = new Date();
    dateEl.textContent = now.toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    timeEl.textContent = now.toLocaleTimeString('en-US');
  };
  tick();
  setInterval(tick, 1000);
}

const languageDialog = document.getElementById('language-dialog');
const languageTile = document.querySelector('.language-tile');

if (languageDialog instanceof HTMLDialogElement && languageTile instanceof HTMLButtonElement) {
  const closeButton = languageDialog.querySelector('.language-dialog__close');

  languageTile.addEventListener('click', () => languageDialog.showModal());
  closeButton?.addEventListener('click', () => languageDialog.close());
  languageDialog.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      languageDialog.close();
    }
  });
  languageDialog.addEventListener('click', (event) => {
    if (event.target === languageDialog) languageDialog.close();
  });
}

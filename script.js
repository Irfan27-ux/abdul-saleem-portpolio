const menuButton = document.getElementById('menuButton');
const navigation = document.getElementById('navigation');

function setMenuOpen(opened) {
  navigation.classList.toggle('open', opened);
  menuButton.setAttribute('aria-expanded', String(opened));
  menuButton.setAttribute('aria-label', opened ? 'Close menu' : 'Open menu');
  menuButton.textContent = opened ? '×' : '☰';
}

menuButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const opened = !navigation.classList.contains('open');
  setMenuOpen(opened);
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenuOpen(false));
});

document.addEventListener('click', (event) => {
  if (
    navigation.classList.contains('open') &&
    !navigation.contains(event.target) &&
    event.target !== menuButton
  ) {
    setMenuOpen(false);
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    setMenuOpen(false);
    menuButton.focus();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && navigation.classList.contains('open')) {
    setMenuOpen(false);
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

const copyName = document.getElementById('copyName');
const toast = document.getElementById('toast');
let toastTimer;

copyName.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText('Abdul Saleem S R');
    toast.textContent = 'Name copied to clipboard';
  } catch {
    toast.textContent = 'Abdul Saleem S R';
  }
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
});

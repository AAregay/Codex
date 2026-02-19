const yearTarget = document.getElementById('year');
if (yearTarget) {
  yearTarget.textContent = `${new Date().getFullYear()}`;
}

const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', `${isOpen}`);
  });
}

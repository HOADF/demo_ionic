window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    if (window.scrollY > 50) {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.7)';
    }
});

const burger = document.getElementById('burger');
const navMenu = document.getElementById('nav-menu');

function setMenu(open) {
    burger.classList.toggle('active', open);
    navMenu.classList.toggle('active', open);
    burger.setAttribute('aria-expanded', String(open));
}
burger.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
navMenu.querySelectorAll('a').forEach(link => link.addEventListener('click', () => { setMenu(false); if (matchMedia('(max-width: 768px)').matches) burger.focus(); }));
document.addEventListener('keydown', event => { if (event.key === 'Escape' && navMenu.classList.contains('active')) { setMenu(false); burger.focus(); } });
matchMedia('(max-width: 768px)').addEventListener('change', () => setMenu(false));

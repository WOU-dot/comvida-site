// Navbar: transparent → white on scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navMenu.classList.toggle('open');
});

// Close menu on link click (mobile)
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  });
});

// Fade-in on scroll via IntersectionObserver
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

// Contact form → WhatsApp
const form = document.getElementById('contactForm');

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const nome     = document.getElementById('nome').value.trim();
  const email    = document.getElementById('email').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  if (!nome || !email || !telefone) {
    showError('Por favor, preencha os campos obrigatórios (nome, e-mail e telefone).');
    return;
  }

  if (!isValidEmail(email)) {
    showError('Digite um e-mail válido.');
    return;
  }

  const parts = [
    `Olá! Me chamo *${nome}* e tenho interesse no programa *ComVIDA* da EVIDA.`,
    `📧 E-mail: ${email}`,
    `📱 Telefone: ${telefone}`,
  ];
  if (mensagem) parts.push(`💬 Mensagem: ${mensagem}`);

  const text = encodeURIComponent(parts.join('\n'));
  window.open(`https://wa.me/5521985478875?text=${text}`, '_blank');
});

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(msg) {
  const existing = form.querySelector('.form__error');
  if (existing) existing.remove();

  const el = document.createElement('p');
  el.className = 'form__error';
  el.style.cssText = 'color:#C0392B;font-size:.85rem;margin-top:-8px;';
  el.textContent = msg;
  form.querySelector('button[type="submit"]').before(el);

  setTimeout(() => el.remove(), 4000);
}

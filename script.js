// Active navigation indicator + mobile drawer
const navLinks = document.querySelectorAll('.nav-link');
const navContainer = document.querySelector('.nav-links');
const menuToggle = document.querySelector('.menu-toggle');

const modal = document.getElementById('contactModal');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const closeModalBtn = document.getElementById('closeModal');
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

function openModal(mode = 'talk') {
  if (mode === 'hire') {
    modalTitle.textContent = 'Hire Surya Samanta';
    modalSubtitle.textContent = 'Share your role or project details and let us build something great.';
  } else {
    modalTitle.textContent = "Let's Talk";
    modalSubtitle.textContent = 'Send a quick message and Surya will get back to you soon.';
  }
  formStatus.textContent = '';
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  const firstInput = contactForm.querySelector('input');
  if (firstInput) firstInput.focus();
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

navLinks.forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    navContainer.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');

    if (link.dataset.section === 'Contact') {
      openModal('talk');
    }
  });
});

if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navContainer.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

document.querySelectorAll('[data-open-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    openModal(btn.dataset.openModal);
  });
});

closeModalBtn.addEventListener('click', closeModal);

modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) closeModal();
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = contactForm.elements.name.value.trim();
  formStatus.textContent = `Thanks, ${name || 'there'}! Your message has been received.`;
  contactForm.reset();
});

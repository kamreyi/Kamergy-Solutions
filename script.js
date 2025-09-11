// Mobile Menu Toggle
document.getElementById('mobile-menu-btn').addEventListener('click', function () {
  const menu = document.getElementById('mobile-menu');
  menu.classList.toggle('hidden');
});

// Smooth Scroll
function scrollToSection(sectionId) {
  document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

// Show Modal
function showServiceDetails(serviceId) {
  const modal = document.getElementById(`${serviceId}-modal`);
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
  }
}

// Close Modal
document.querySelectorAll('.close-modal').forEach((btn) => {
  btn.addEventListener('click', function () {
    this.closest('.modal').style.display = 'none';
    document.body.style.overflow = '';
  });
});

document.querySelectorAll('.modal').forEach((modal) => {
  modal.addEventListener('click', function (e) {
    if (e.target === this) {
      this.style.display = 'none';
      document.body.style.overflow = '';
    }
  });
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach((modal) => {
      modal.style.display = 'none';
    });
    document.body.style.overflow = '';
  }
});

// Contact Form
document.getElementById('contact-form').addEventListener('submit', function (e) {
  e.preventDefault();
  const formMessage = document.getElementById('form-message');
  formMessage.textContent = 'Thank you for your message! We will get back to you soon.';
  formMessage.className = 'text-green-600 font-semibold';
  formMessage.classList.remove('hidden');
  this.reset();
});

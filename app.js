// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// Mobile nav toggle
const menuToggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('.top-nav ul');
if (menuToggle && navList) {
  menuToggle.addEventListener('click', () => navList.classList.toggle('show'));
}

// IntersectionObserver for reveal animations
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.panel, .feature-card, .card, .step, .hero-card').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Dashboard interactions
const incidentList = document.getElementById('incidentList');
const toast = document.getElementById('toast');
const idStatus = document.getElementById('idStatus');
const touristName = document.getElementById('touristName');

function addIncident(title, severity) {
  const li = document.createElement('li');
  li.innerHTML = `
    <div>
      <p class="title">${title}</p>
      <p class="meta">Updated just now</p>
    </div>
    <span class="pill ${severity}">${severity === 'high' ? 'High' : severity === 'medium' ? 'Medium' : 'Low'}</span>
  `;
  incidentList.prepend(li);
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('visible-toast');
  setTimeout(() => toast.classList.remove('visible-toast'), 2500);
}

document.getElementById('btnSOS').addEventListener('click', () => {
  addIncident('SOS Triggered - Gran Via', 'high');
  showToast('SOS acknowledged. Dispatching responders.');
});

document.getElementById('btnGeofence').addEventListener('click', () => {
  addIncident('Geofence Breach - Royal Gardens', 'medium');
  showToast('Breach logged. Guidance sent to tourist.');
});

document.getElementById('btnVerify').addEventListener('click', () => {
  idStatus.textContent = 'ID Re-verified';
  idStatus.className = 'pill success';
  touristName.textContent = 'Aisha Rahman ✓';
  showToast('Digital ID verified on-chain.');
});

// Contact form validation
const form = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');

form.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(form);
  const values = Object.fromEntries(data.entries());
  if (!values.name || !values.email || !values.org || !values.message) {
    formStatus.textContent = 'Please fill all fields.';
    formStatus.style.color = '#f87171';
    return;
  }
  const emailValid = /\S+@\S+\.\S+/.test(values.email);
  if (!emailValid) {
    formStatus.textContent = 'Enter a valid email.';
    formStatus.style.color = '#f87171';
    return;
  }
  formStatus.textContent = 'Thanks! We will reach out within one business day.';
  formStatus.style.color = '#4ade80';
  form.reset();
});

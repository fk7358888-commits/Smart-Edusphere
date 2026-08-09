const contactForm = document.getElementById('contactForm');
const startButton = document.getElementById('startButton');
const joinButton = document.getElementById('joinButton');
const demoButton = document.getElementById('demoButton');

const showToast = (message) => {
  const toast = document.createElement('div');
  toast.className = 'toast-message';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.classList.add('visible'), 10);
  setTimeout(() => {
    toast.classList.remove('visible');
    setTimeout(() => toast.remove(), 300);
  }, 2800);
};

if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !message) {
      showToast('Please complete all fields before sending.');
      return;
    }

    contactForm.reset();
    showToast(`Thanks, ${name}! Your message has been sent.`);
  });
}

const handleAction = (text) => {
  showToast(text);
};

startButton?.addEventListener('click', () => handleAction('Heading to courses...'));
joinButton?.addEventListener('click', () => handleAction('Welcome! Registration starts here.'));
demoButton?.addEventListener('click', () => handleAction('Demo request received.'));

const toastStyles = document.createElement('style');
toastStyles.textContent = `
.toast-message {
  position: fixed;
  left: 50%;
  bottom: 2rem;
  transform: translateX(-50%) translateY(20px);
  background: rgba(15, 23, 42, 0.96);
  color: white;
  padding: 1rem 1.4rem;
  border-radius: 999px;
  box-shadow: 0 16px 45px rgba(15, 23, 42, 0.35);
  opacity: 0;
  transition: opacity 0.25s ease, transform 0.25s ease;
  z-index: 999;
}
.toast-message.visible {
  opacity: 1;
  transform: translateX(-50%) translateY(0);
}
`;
document.head.appendChild(toastStyles);

// Wavelength front-end demo. Works on GitHub Pages without a build step.
// IMPORTANT: Paste your deployed Google Apps Script WEB APP URL below to
// connect signups to your existing Google Sheet. Do not put API keys here.
const GOOGLE_SHEETS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbzTpUyhTRzzCV1FaJWwSQRx02bxc7GlpCwDTs4cW5InYHVtxND8ndDJsLgHBNqpq-hY/exec";

const signupForm = document.getElementById('beta-form');
const formMessage = document.getElementById('form-message');
const submitButton = signupForm.querySelector('button[type="submit"]');
function setMessage(message, kind = '') {
  formMessage.className = 'form-footnote' + (kind ? ` ${kind}` : '');
  formMessage.textContent = message;
}

signupForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const nameInput = document.getElementById('first-name');
  const emailInput = document.getElementById('email');
  nameInput.setAttribute('aria-invalid', String(!nameInput.checkValidity()));
  emailInput.setAttribute('aria-invalid', String(!emailInput.checkValidity()));
  if (!nameInput.checkValidity()) { nameInput.reportValidity(); return; }
  if (!emailInput.checkValidity()) { emailInput.reportValidity(); return; }

  if (!GOOGLE_SHEETS_WEB_APP_URL) {
    setMessage('The waitlist is not connected yet. Please try again soon.', 'error');
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  setMessage('Submitting your request…');
  try {
    // Google Apps Script returns opaque responses with no-cors. A resolved
    // request confirms submission was sent, NOT that Google Sheets saved it.
    const payload = new URLSearchParams({
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      source: 'Wavelength landing page',
    });
    await fetch(GOOGLE_SHEETS_WEB_APP_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: payload,
    });
    setMessage('Request sent! You should hear from us when the beta opens.', 'success');
    signupForm.reset();
    nameInput.removeAttribute('aria-invalid');
    emailInput.removeAttribute('aria-invalid');
  } catch (error) {
    setMessage('Could not send your request. Please try again.', 'error');
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = 'Get Early Access';
  }
});

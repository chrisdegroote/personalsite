
// Minimal client-side validation + redirect to thank-you page
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const f = (id) => document.getElementById(id);

  form.addEventListener('submit', (e) => {
    // Let HTML5 validations run first
    let ok = form.checkValidity();
    // Custom checks
    const pwd = f('password').value.trim();
    const cpw = f('confirmPassword').value.trim();
    const email = f('email').value.trim();

    // Clear old errors
    ['firstNameError','lastNameError','emailError','passwordError','confirmPasswordError']
      .forEach(id => (f(id).textContent = ''));

    if (!/.+@.+\..+/.test(email)) {
      ok = false;
      f('emailError').textContent = 'Please enter a valid email address.';
    }
    if (pwd.length < 8) {
      ok = false;
      f('passwordError').textContent = 'Password must be at least 8 characters.';
    }
    if (pwd !== cpw) {
      ok = false;
      f('confirmPasswordError').textContent = 'Passwords do not match.';
    }

    if (!ok) {
      e.preventDefault();
      // Make sure the first invalid control is focused
      const firstInvalid = form.querySelector(':invalid') || f('email');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Simulate submission + redirect
    e.preventDefault();
    window.location.href = 'thankyou.html';
  });
});

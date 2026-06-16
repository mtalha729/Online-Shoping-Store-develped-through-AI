/**
 * LUXE STORE — Authentication Module
 */

const Auth = (() => {
  function initLogin() {
    const form = document.getElementById('login-form');
    if (!form) return;

    initPasswordToggle();
    initTheme();

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors(form);

      const email = form.email.value.trim();
      const password = form.password.value;

      let valid = true;

      if (!email || !isValidEmail(email)) {
        showError(form.email, 'Please enter a valid email address');
        valid = false;
      }

      if (!password || password.length < 6) {
        showError(form.password, 'Password must be at least 6 characters');
        valid = false;
      }

      if (!valid) return;

      const btn = form.querySelector('.auth-form__submit');
      btn.disabled = true;
      btn.textContent = 'Signing in...';

      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Sign In';
        showAuthToast('Welcome back! Login successful.', 'success');
        setTimeout(() => { window.location.href = 'index.html'; }, 1500);
      }, 1200);
    });

    document.querySelectorAll('.auth-social__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        showAuthToast('Social login coming soon!', 'info');
      });
    });
  }

  function initSignup() {
    const form = document.getElementById('signup-form');
    if (!form) return;

    initPasswordToggle();
    initTheme();

    const passwordInput = form.password;
    passwordInput?.addEventListener('input', () => {
      updatePasswordStrength(passwordInput.value);
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors(form);

      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const password = form.password.value;
      const confirm = form.confirmPassword.value;
      const terms = form.terms.checked;

      let valid = true;

      if (!name || name.length < 2) {
        showError(form.name, 'Please enter your full name');
        valid = false;
      }

      if (!email || !isValidEmail(email)) {
        showError(form.email, 'Please enter a valid email address');
        valid = false;
      }

      if (!password || password.length < 8) {
        showError(form.password, 'Password must be at least 8 characters');
        valid = false;
      }

      if (password !== confirm) {
        showError(form.confirmPassword, 'Passwords do not match');
        valid = false;
      }

      if (!terms) {
        showAuthToast('Please accept the terms and conditions', 'error');
        valid = false;
      }

      if (!valid) return;

      const btn = form.querySelector('.auth-form__submit');
      btn.disabled = true;
      btn.textContent = 'Creating account...';

      setTimeout(() => {
        btn.disabled = false;
        btn.textContent = 'Create Account';
        showAuthToast('Account created successfully!', 'success');
        setTimeout(() => { window.location.href = 'login.html'; }, 1500);
      }, 1200);
    });

    document.querySelectorAll('.auth-social__btn').forEach(btn => {
      btn.addEventListener('click', () => {
        showAuthToast('Social signup coming soon!', 'info');
      });
    });
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function showError(input, message) {
    input.classList.add('error');
    const group = input.closest('.auth-form__group');
    const errorEl = group?.querySelector('.auth-form__error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('visible');
    }
  }

  function clearErrors(form) {
    form.querySelectorAll('.auth-form__input').forEach(i => i.classList.remove('error'));
    form.querySelectorAll('.auth-form__error').forEach(e => {
      e.classList.remove('visible');
      e.textContent = '';
    });
  }

  function updatePasswordStrength(password) {
    const fill = document.querySelector('.password-strength__fill');
    const text = document.querySelector('.password-strength__text');
    if (!fill || !text) return;

    let strength = 0;
    if (password.length >= 8) strength++;
    if (/[A-Z]/.test(password)) strength++;
    if (/[0-9]/.test(password)) strength++;
    if (/[^A-Za-z0-9]/.test(password)) strength++;

    const levels = ['', 'weak', 'fair', 'good', 'strong'];
    const labels = ['', 'Weak', 'Fair', 'Good', 'Strong'];

    fill.className = 'password-strength__fill';
    if (strength > 0) {
      fill.classList.add(`password-strength__fill--${levels[strength]}`);
    }
    text.textContent = strength > 0 ? `Password strength: ${labels[strength]}` : '';
  }

  function initPasswordToggle() {
    document.querySelectorAll('.auth-form__toggle-password').forEach(toggle => {
      toggle.addEventListener('click', () => {
        const input = toggle.closest('.auth-form__input-wrapper')?.querySelector('input');
        if (!input) return;
        const isPassword = input.type === 'password';
        input.type = isPassword ? 'text' : 'password';
        toggle.textContent = isPassword ? '🙈' : '👁';
      });
    });
  }

  function initTheme() {
    const saved = localStorage.getItem('luxe_theme') || 'light';
    document.documentElement.setAttribute('data-theme', saved);
  }

  function showAuthToast(message, type) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const icons = { success: '✓', error: '✕', info: 'ℹ' };
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <span class="toast__icon">${icons[type]}</span>
      <span class="toast__message">${message}</span>
    `;
    container.appendChild(toast);

    setTimeout(() => {
      toast.classList.add('removing');
      setTimeout(() => toast.remove(), 300);
    }, 3500);
  }

  return { initLogin, initSignup };
})();

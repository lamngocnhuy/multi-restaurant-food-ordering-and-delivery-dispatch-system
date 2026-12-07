'use strict';

(() => {
  const form = document.querySelector('#auth-form');
  const title = document.querySelector('#auth-title');
  const description = document.querySelector('#auth-description');
  const feedback = document.querySelector('#auth-feedback');
  const submit = form.querySelector('[type=submit]');
  const submitLabel = document.querySelector('#auth-submit-label');
  const name = document.querySelector('#auth-name');
  const phone = document.querySelector('#auth-phone');
  const email = document.querySelector('#auth-email');
  const password = document.querySelector('#auth-password');
  const passwordToggle = document.querySelector('[aria-controls="auth-password"]');
  const demo = document.querySelector('.auth-demo');
  const tabs = [...document.querySelectorAll('[data-auth-mode]')];
  const destinations = Object.freeze({customer:'/order',restaurant:'/restaurant',driver:'/driver',admin:'/admin'});
  let mode = 'login';

  function showError(message = '', success = false) {
    feedback.textContent = message;
    feedback.hidden = !message;
    feedback.classList.toggle('form-success', success);
    feedback.classList.toggle('form-error', !success);
  }

  function setPasswordVisible(visible) {
    password.type = visible ? 'text' : 'password';
    const label = visible ? 'Hide password' : 'Show password';
    passwordToggle.setAttribute('aria-label', label);
    passwordToggle.title = label;
  }

  passwordToggle.addEventListener('click', () => setPasswordVisible(password.type === 'password'));

  function changeMode(next) {
    mode = ['register', 'driver-application'].includes(next) ? next : 'login';
    const registering = mode === 'register';
    const applying = mode === 'driver-application';
    const needsIdentity = registering || applying;
    document.querySelector('#auth-name-field').hidden = !needsIdentity;
    document.querySelector('#auth-phone-field').hidden = !needsIdentity;
    name.disabled = phone.disabled = !needsIdentity;
    name.required = needsIdentity;
    setPasswordVisible(false);
    password.minLength = registering ? 8 : 1;
    password.autocomplete = registering ? 'new-password' : 'current-password';
    password.placeholder = registering ? 'At least 8 characters' : 'Your password';
    form.action = applying ? '/api/driver-applications' : '/api/auth/' + mode;
    title.textContent = applying ? 'Apply to become a driver' : registering ? 'Create a customer account' : 'Sign in to Gather';
    description.textContent = applying
      ? 'Send your contact details to the operations team. You can sign in as a driver after an administrator approves your application.'
      : registering
        ? 'Create an account to order from local restaurants. Staff should sign in with their work account.'
        : 'One sign-in for customers, restaurant teams, drivers, and administrators.';
    submitLabel.textContent = applying ? 'Submit application' : registering ? 'Create account' : 'Sign in';
    if (demo) demo.hidden = mode !== 'login';
    tabs.forEach(tab => {
      const active = tab.dataset.authMode === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-pressed', String(active));
    });
    showError();
  }

  async function request(path, options = {}) {
    let response;
    try {
      response = await fetch(path, {credentials:'same-origin', ...options});
    } catch {
      throw new Error('Could not connect to Gather. Check your connection and try again.');
    }
    let data;
    try { data = await response.json(); } catch { data = {}; }
    if (!response.ok) {
      const detail = data.detail;
      const errors = Array.isArray(detail) ? detail.map(item => {
        const field = (item.loc || []).filter(part => part !== 'body').join(' ');
        return (field ? field + ': ' : '') + (item.msg || 'Check this field.');
      }).join(' ') : detail;
      throw new Error(typeof errors === 'string' && errors ? errors : 'Gather could not sign you in. Try again.');
    }
    return data;
  }

  tabs.forEach(tab => tab.addEventListener('click', () => {
    if (submit.disabled) return;
    if (mode !== tab.dataset.authMode) password.value = '';
    changeMode(tab.dataset.authMode);
    (mode !== 'login' ? name : email).focus();
  }));

  document.querySelectorAll('[data-demo-role]').forEach(button => button.addEventListener('click', () => {
    if (submit.disabled || !Object.hasOwn(destinations, button.dataset.demoRole)) return;
    changeMode('login');
    email.value = button.dataset.demoRole + '@localtable.vn';
    password.value = 'Demo123!';
    submit.focus();
  }));

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const payload = Object.fromEntries(new FormData(form));
    submit.disabled = true;
    showError();
    submitLabel.textContent = mode === 'register' ? 'Creating account…' : 'Signing in…';
    let navigating = false;
    try {
      if (mode === 'driver-application') {
        await request('/api/driver-applications', {
          method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload),
        });
        form.reset();
        changeMode('login');
        showError('Application submitted. The operations team will review it before activating your driver account.', true);
        return;
      }
      const {user} = await request('/api/auth/' + mode, {
        method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(payload),
      });
      if (!user?.id || !Object.hasOwn(destinations, user.role)) throw new Error('This account has no Gather workspace. Contact an administrator.');
      const session = await request('/api/auth/me');
      if (session.user?.id !== user.id || session.user?.role !== user.role) throw new Error('Your browser did not save the session. Allow cookies for Gather and sign in again.');
      location.replace(destinations[user.role]);
      navigating = true;
    } catch (error) {
      showError(error.message);
    } finally {
      if (!navigating) {
        submit.disabled = false;
        submitLabel.textContent = mode === 'register' ? 'Create account' : 'Sign in';
      }
    }
  });

  window.addEventListener('pagehide', event => { if (event.persisted) document.body.hidden = true; });
  window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });
})();

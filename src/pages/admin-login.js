/**
 * Admin Login Page - XM源码集市
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function adminLoginPage(env, lang = 'zh') {
  const content = `
    <div style="min-height: 80vh; display: flex; align-items: center; justify-content: center; position: relative;">
      <div style="position: absolute; top: 0; left: 0; right: 0; bottom: 0; background: var(--gradient-hero); pointer-events: none;"></div>
      <div style="background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); width: 100%; max-width: 420px; padding: 2.5rem; margin: 2rem; position: relative; box-shadow: var(--shadow-xl);">
        <div style="text-align: center; margin-bottom: 2rem;">
          <div style="width: 64px; height: 64px; background: var(--gradient-accent); border-radius: 1rem; display: flex; align-items: center; justify-content: center; font-size: 2rem; margin: 0 auto 1rem; box-shadow: 0 4px 20px rgba(59,130,246,0.3); color: white;">&#128187;</div>
          <h1 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 0.5rem; font-weight: 700;">${t('adminLogin.title', lang)}</h1>
          <p style="color: var(--text-secondary); font-size: 0.9rem;">${t('adminLogin.subtitle', lang)}</p>
        </div>

        <form id="login-form">
          <div class="form-group">
            <label class="form-label">${t('adminLogin.username', lang)}</label>
            <input type="text" id="username" class="form-input" placeholder="${t('adminLogin.usernamePlaceholder', lang)}" required autocomplete="username" />
          </div>

          <div class="form-group">
            <label class="form-label">${t('adminLogin.password', lang)}</label>
            <input type="password" id="password" class="form-input" placeholder="${t('adminLogin.passwordPlaceholder', lang)}" required autocomplete="current-password" />
          </div>

          <div id="login-error" style="display: none; background: rgba(239,68,68,0.1); color: var(--danger); padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 1rem; font-size: 0.9rem; border: 1px solid rgba(239,68,68,0.2);"></div>

          <button type="submit" class="btn btn-primary" style="width: 100%;">${t('adminLogin.signIn', lang)}</button>
        </form>

        <div style="margin-top: 1.5rem; text-align: center;">
          <p style="color: var(--text-muted); font-size: 0.8rem; margin-bottom: 0.75rem;">${t('adminLogin.defaultCredentials', lang)}</p>
          <a href="/" style="color: var(--primary); text-decoration: none; font-size: 0.9rem;">${t('adminLogin.backToWebsite', lang)}</a>
        </div>
      </div>
    </div>
  `;

  const scripts = `
    <script>
      const token = localStorage.getItem('admin_token');
      if (token) {
        API.post('/admin/verify', { token })
          .then(() => { window.location.href = '/admin/dashboard'; })
          .catch(() => { localStorage.removeItem('admin_token'); });
      }

      document.getElementById('login-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const errorDiv = document.getElementById('login-error');
        const submitBtn = e.target.querySelector('button[type="submit"]');

        errorDiv.style.display = 'none';
        submitBtn.disabled = true;
        submitBtn.textContent = __('adminLogin.signingIn');

        try {
          const response = await API.post('/admin/login', { username, password });
          if (response.success) {
            localStorage.setItem('admin_token', response.data.token);
            localStorage.setItem('admin_role', response.data.user.role || 'admin');
            showNotification(__('adminLogin.loginSuccess'), 'success');
            setTimeout(() => { window.location.href = '/admin/dashboard'; }, 1000);
          } else {
            throw new Error(response.error || __('adminLogin.loginFailed'));
          }
        } catch (error) {
          errorDiv.textContent = error.message || __('adminLogin.invalidCredentials');
          errorDiv.style.display = 'block';
          submitBtn.disabled = false;
          submitBtn.textContent = __('adminLogin.signIn');
        }
      });
    </script>
  `;

  const html = createLayout(
    t('adminLogin.pageTitle', lang),
    content,
    lang,
    scripts,
    '',
    false
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
    },
  });
}
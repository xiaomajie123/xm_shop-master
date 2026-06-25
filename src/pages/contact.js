/**
 * Contact Page - XM源码集市
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function contactPage(env, lang = 'zh') {
  let siteName = t('common.siteName', lang);
  try {
    const settingsJson = await env.STATIC_ASSETS.get('website_settings');
    if (settingsJson) {
      const settings = JSON.parse(settingsJson);
      siteName = settings.site_name || siteName;
    }
  } catch (error) {
    console.error('Error loading settings for SEO:', error);
  }

  const content = `
    <section class="hero" style="padding: 3rem 2rem 2.5rem;">
      <div class="container">
        <h1>${t('contact.title', lang)}</h1>
        <p>${t('contact.subtitle', lang)}</p>
      </div>
    </section>

    <section class="container" style="margin-top: 4rem; margin-bottom: 4rem;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem;">
        <!-- Contact Info -->
        <div>
          <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--primary-light);">${t('contact.getInTouch', lang)}</h2>
          <p style="color: var(--text-secondary); line-height: 1.8; margin-bottom: 2rem;">${t('contact.getInTouchDesc', lang)}</p>

          <div style="margin-bottom: 2.5rem;">
            <div style="display: flex; align-items: flex-start; margin-bottom: 1.5rem; gap: 1rem; padding: 1rem; background: var(--gradient-card); border: 1px solid var(--border); border-radius: var(--radius);">
              <div style="width: 44px; height: 44px; background: var(--gradient-accent); border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0;">&#128205;</div>
              <div>
                <h3 style="font-weight: 600; margin-bottom: 0.25rem; color: var(--text-primary);">${t('contact.address', lang)}</h3>
                <p id="contact-address" style="color: var(--text-secondary); font-size: 0.9rem;">${t('contact.addressValue', lang)}</p>
              </div>
            </div>
            <div style="display: flex; align-items: flex-start; margin-bottom: 1.5rem; gap: 1rem; padding: 1rem; background: var(--gradient-card); border: 1px solid var(--border); border-radius: var(--radius);">
              <div style="width: 44px; height: 44px; background: var(--gradient-accent); border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0;">&#128231;</div>
              <div>
                <h3 style="font-weight: 600; margin-bottom: 0.25rem; color: var(--text-primary);">${t('contact.email', lang)}</h3>
                <p id="contact-email-info" style="color: var(--text-secondary); font-size: 0.9rem;">
                  <a id="contact-email-link" href="mailto:${t('common.defaultEmail', lang)}" style="color: var(--accent);">${t('common.defaultEmail', lang)}</a>
                </p>
              </div>
            </div>
            <div style="display: flex; align-items: flex-start; margin-bottom: 1.5rem; gap: 1rem; padding: 1rem; background: var(--gradient-card); border: 1px solid var(--border); border-radius: var(--radius);">
              <div style="width: 44px; height: 44px; background: var(--gradient-accent); border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0;">&#128222;</div>
              <div>
                <h3 style="font-weight: 600; margin-bottom: 0.25rem; color: var(--text-primary);">${t('contact.phone', lang)}</h3>
                <p id="contact-phone-info" style="color: var(--text-secondary); font-size: 0.9rem;">${t('contact.phoneValue', lang)}</p>
              </div>
            </div>
            <div style="display: flex; align-items: flex-start; gap: 1rem; padding: 1rem; background: var(--gradient-card); border: 1px solid var(--border); border-radius: var(--radius);">
              <div style="width: 44px; height: 44px; background: var(--gradient-accent); border-radius: 0.75rem; display: flex; align-items: center; justify-content: center; font-size: 1.2rem; flex-shrink: 0;">&#128338;</div>
              <div>
                <h3 style="font-weight: 600; margin-bottom: 0.25rem; color: var(--text-primary);">${t('contact.businessHours', lang)}</h3>
                <p style="color: var(--text-secondary); font-size: 0.9rem;">${t('contact.businessHoursValue', lang)}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 style="font-size: 1rem; margin-bottom: 1rem; color: var(--primary-light);">${t('contact.followUs', lang)}</h3>
            <div style="display: flex; gap: 0.75rem;">
              <a href="#" style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: var(--bg-input); color: var(--text-secondary); border-radius: 50%; text-decoration: none; font-size: 1rem; border: 1px solid var(--border); transition: var(--transition);">f</a>
              <a href="#" style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: var(--bg-input); color: var(--text-secondary); border-radius: 50%; text-decoration: none; font-size: 1rem; border: 1px solid var(--border); transition: var(--transition);">in</a>
              <a href="#" style="width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; background: var(--bg-input); color: var(--text-secondary); border-radius: 50%; text-decoration: none; font-size: 1rem; border: 1px solid var(--border); transition: var(--transition);">t</a>
            </div>
          </div>
        </div>

        <!-- Contact Form -->
        <div>
          <div style="background: var(--gradient-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem;">
            <h2 style="font-size: 1.5rem; margin-bottom: 1.5rem; color: var(--primary-light);">${t('contact.sendMessage', lang)}</h2>
            <form id="contact-form">
              <div class="form-group">
                <label class="form-label">${t('contact.yourName', lang)}</label>
                <input type="text" id="contact-name" class="form-input" required>
              </div>
              <div class="form-group">
                <label class="form-label">${t('contact.emailAddress', lang)}</label>
                <input type="email" id="contact-email" class="form-input" required>
              </div>
              <div class="form-group">
                <label class="form-label">${t('contact.company', lang)}</label>
                <input type="text" id="contact-company" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">${t('contact.phoneNumber', lang)}</label>
                <input type="tel" id="contact-phone" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">${t('contact.country', lang)}</label>
                <input type="text" id="contact-country" class="form-input">
              </div>
              <div class="form-group">
                <label class="form-label">${t('contact.subject', lang)}</label>
                <select id="contact-subject" class="form-select" required>
                  <option value="">${t('contact.selectSubject', lang)}</option>
                  <option value="Code Inquiry">${t('contact.subjectProductInquiry', lang)}</option>
                  <option value="Custom Development">${t('contact.subjectQuoteRequest', lang)}</option>
                  <option value="Technical Support">${t('contact.subjectTechnicalSupport', lang)}</option>
                  <option value="Partnership">${t('contact.subjectPartnership', lang)}</option>
                  <option value="Other">${t('contact.subjectOther', lang)}</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">${t('contact.message', lang)}</label>
                <textarea id="contact-message" class="form-textarea" required placeholder="${t('contact.messagePlaceholder', lang)}"></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">${t('contact.sendBtn', lang)}</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;

  const scripts = `
    <script>
      document.getElementById('contact-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('contact-email').value;
        if (!validateEmail(email)) {
          showNotification(__('contact.invalidEmail'), 'error');
          return;
        }
        const formData = {
          name: document.getElementById('contact-name').value,
          email: email,
          company: document.getElementById('contact-company').value,
          phone: document.getElementById('contact-phone').value,
          country: document.getElementById('contact-country').value,
          message: document.getElementById('contact-subject').value + ': ' + document.getElementById('contact-message').value,
        };
        try {
          const submitBtn = e.target.querySelector('button[type="submit"]');
          submitBtn.disabled = true;
          submitBtn.textContent = __('contact.sending');
          await API.post('/inquiries', formData);
          showNotification(__('contact.thankYou'), 'success');
          document.getElementById('contact-form').reset();
          submitBtn.disabled = false;
          submitBtn.textContent = __('contact.sendBtn');
        } catch (error) {
          console.error('Error sending message:', error);
          showNotification(__('contact.failedSend'), 'error');
          const submitBtn = e.target.querySelector('button[type="submit"]');
          submitBtn.disabled = false;
          submitBtn.textContent = __('contact.sendBtn');
        }
      });

      async function loadContactInfo() {
        try {
          const response = await API.get('/settings');
          if (response.success) {
            const s = response.data;
            const addrEl = document.getElementById('contact-address');
            if (addrEl && s.address) addrEl.innerHTML = s.address.replace(/\\\\n/g, '<br>');
            const emailLink = document.getElementById('contact-email-link');
            if (emailLink && s.email) { emailLink.href = 'mailto:' + s.email; emailLink.textContent = s.email; }
            const phoneEl = document.getElementById('contact-phone-info');
            if (phoneEl && s.phone) phoneEl.textContent = s.phone;
          }
        } catch (error) { console.error('Error loading contact info:', error); }
      }

      loadContactInfo();

      var style = document.createElement('style');
      style.textContent = '@media (max-width: 768px) { section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; } }';
      document.head.appendChild(style);
    </script>
  `;

  const html = createLayout(
    `${t('contact.title', lang)} - ${siteName}`,
    content,
    lang,
    scripts,
    `${t('contact.subtitle', lang)} ${siteName}`,
    false
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=60',
    },
  });
}
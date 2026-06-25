/**
 * About Page - XM源码集市
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function aboutPage(env, lang = 'zh') {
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
    <!-- Page Header -->
    <section class="hero" style="padding: 3rem 2rem 2.5rem;">
      <div class="container">
        <h1>${t('about.title', lang)}</h1>
        <p>${t('about.subtitle', lang)}</p>
      </div>
    </section>

    <!-- Who We Are -->
    <section class="container" style="margin-top: 4rem;">
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; align-items: center;">
        <div>
          <h2 style="font-size: 1.75rem; margin-bottom: 1.25rem; color: var(--primary-light);">${t('about.whoWeAre', lang)}</h2>
          <p style="color: var(--text-secondary); line-height: 1.9; margin-bottom: 1.25rem; font-size: 0.98rem;">
            ${t('about.whoWeAreP1', lang)}
          </p>
          <p style="color: var(--text-secondary); line-height: 1.9; margin-bottom: 1.25rem; font-size: 0.98rem;">
            ${t('about.whoWeAreP2', lang)}
          </p>
          <p style="color: var(--text-secondary); line-height: 1.9; font-size: 0.98rem;">
            ${t('about.whoWeAreP3', lang)}
          </p>
        </div>
        <div>
          <div style="background: var(--gradient-card); border: 1px solid var(--border); padding: 2rem; border-radius: var(--radius-lg);">
            <h3 style="color: var(--accent); margin-bottom: 1.25rem; font-size: 1.1rem;">${t('about.quickFacts', lang)}</h3>
            <ul style="list-style: none;">
              <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border); color: var(--text-secondary);">
                <strong style="color: var(--text-primary);">${t('about.founded', lang)}:</strong> ${t('about.foundedYear', lang)}
              </li>
              <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border); color: var(--text-secondary);">
                <strong style="color: var(--text-primary);">${t('about.employees', lang)}:</strong> ${t('about.employeesCount', lang)}
              </li>
              <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border); color: var(--text-secondary);">
                <strong style="color: var(--text-primary);">${t('about.countriesServed', lang)}:</strong> ${t('about.countriesServedCount', lang)}
              </li>
              <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border); color: var(--text-secondary);">
                <strong style="color: var(--text-primary);">${t('about.annualProduction', lang)}:</strong> ${t('about.annualProductionCount', lang)}
              </li>
              <li style="padding: 0.75rem 0; color: var(--text-secondary);">
                <strong style="color: var(--text-primary);">${t('about.certifications', lang)}:</strong> ${t('about.certificationsList', lang)}
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Core Values -->
    <section class="container" style="margin-top: 4rem;">
      <h2 class="section-title">${t('about.coreValues', lang)}</h2>
      <p class="section-subtitle">${lang === 'zh' ? '驱动我们不断前行的核心理念' : 'The principles that drive us forward'}</p>
      <div class="grid grid-4">
        <div class="feature-card">
          <div class="feature-icon">&#127919;</div>
          <h3>${t('about.qualityFirst', lang)}</h3>
          <p>${t('about.qualityFirstDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#128640;</div>
          <h3>${t('about.innovation', lang)}</h3>
          <p>${t('about.innovationDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#129309;</div>
          <h3>${t('about.customerFocus', lang)}</h3>
          <p>${t('about.customerFocusDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#127793;</div>
          <h3>${t('about.sustainability', lang)}</h3>
          <p>${t('about.sustainabilityDesc', lang)}</p>
        </div>
      </div>
    </section>

    <!-- Journey Timeline -->
    <section class="container" style="margin-top: 5rem;">
      <h2 class="section-title">${t('about.journey', lang)}</h2>
      <p class="section-subtitle">${lang === 'zh' ? '从创立到行业领先的成长之路' : 'Our growth from startup to industry leader'}</p>
      <div style="max-width: 800px; margin: 0 auto;">
        <div style="border-left: 2px solid var(--primary); padding-left: 2rem;">
          <div style="margin-bottom: 2.5rem; position: relative;">
            <div style="position: absolute; left: -2.55rem; width: 1.1rem; height: 1.1rem; border-radius: 50%; background: var(--gradient-accent); box-shadow: 0 0 12px rgba(108,92,231,0.5);"></div>
            <h3 style="color: var(--primary-light); margin-bottom: 0.5rem; font-size: 1.05rem;">${t('about.journey2000', lang)}</h3>
            <p style="color: var(--text-secondary); font-size: 0.92rem;">${t('about.journey2000Desc', lang)}</p>
          </div>
          <div style="margin-bottom: 2.5rem; position: relative;">
            <div style="position: absolute; left: -2.55rem; width: 1.1rem; height: 1.1rem; border-radius: 50%; background: var(--gradient-accent); box-shadow: 0 0 12px rgba(108,92,231,0.5);"></div>
            <h3 style="color: var(--primary-light); margin-bottom: 0.5rem; font-size: 1.05rem;">${t('about.journey2005', lang)}</h3>
            <p style="color: var(--text-secondary); font-size: 0.92rem;">${t('about.journey2005Desc', lang)}</p>
          </div>
          <div style="margin-bottom: 2.5rem; position: relative;">
            <div style="position: absolute; left: -2.55rem; width: 1.1rem; height: 1.1rem; border-radius: 50%; background: var(--gradient-accent); box-shadow: 0 0 12px rgba(108,92,231,0.5);"></div>
            <h3 style="color: var(--primary-light); margin-bottom: 0.5rem; font-size: 1.05rem;">${t('about.journey2010', lang)}</h3>
            <p style="color: var(--text-secondary); font-size: 0.92rem;">${t('about.journey2010Desc', lang)}</p>
          </div>
          <div style="margin-bottom: 2.5rem; position: relative;">
            <div style="position: absolute; left: -2.55rem; width: 1.1rem; height: 1.1rem; border-radius: 50%; background: var(--gradient-accent); box-shadow: 0 0 12px rgba(108,92,231,0.5);"></div>
            <h3 style="color: var(--primary-light); margin-bottom: 0.5rem; font-size: 1.05rem;">${t('about.journey2015', lang)}</h3>
            <p style="color: var(--text-secondary); font-size: 0.92rem;">${t('about.journey2015Desc', lang)}</p>
          </div>
          <div style="position: relative;">
            <div style="position: absolute; left: -2.55rem; width: 1.1rem; height: 1.1rem; border-radius: 50%; background: var(--accent); box-shadow: 0 0 16px rgba(0,206,201,0.6);"></div>
            <h3 style="color: var(--accent); margin-bottom: 0.5rem; font-size: 1.05rem;">${t('about.journey2024', lang)}</h3>
            <p style="color: var(--text-secondary); font-size: 0.92rem;">${t('about.journey2024Desc', lang)}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Certifications -->
    <section class="container" style="margin-top: 5rem; margin-bottom: 4rem;">
      <h2 class="section-title">${t('about.certsAwards', lang)}</h2>
      <p class="section-subtitle">${lang === 'zh' ? '为您的每一次购买保驾护航' : 'Protecting every purchase you make'}</p>
      <div class="grid grid-2">
        <div class="feature-card">
          <div class="feature-icon">&#128269;</div>
          <h3>${t('about.certISO', lang)}</h3>
          <p>${t('about.certISODesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#128172;</div>
          <h3>${t('about.certCE', lang)}</h3>
          <p>${t('about.certCEDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#128176;</div>
          <h3>${t('about.certSGS', lang)}</h3>
          <p>${t('about.certSGSDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#11088;</div>
          <h3>${t('about.certAward', lang)}</h3>
          <p>${t('about.certAwardDesc', lang)}</p>
        </div>
      </div>
    </section>
  `;

  const scripts = `
    <script>
      var style = document.createElement('style');
      style.textContent = '@media (max-width: 768px) { section > div > div[style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; } }';
      document.head.appendChild(style);
    </script>
  `;

  const html = createLayout(
    `${t('about.title', lang)} - ${siteName}`,
    content,
    lang,
    scripts,
    `${t('about.subtitle', lang)} - ${siteName}`,
    false
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=60',
    },
  });
}
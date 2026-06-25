/**
 * Home Page - XM源码集市
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function homePage(env, lang = 'zh') {
  let settings = {
    site_name: t('common.siteName', lang),
    site_description: t('common.siteDescription', lang),
    company_intro: t('common.companyIntro', lang),
  };

  try {
    const settingsJson = await env.STATIC_ASSETS.get('website_settings');
    if (settingsJson) {
      const savedSettings = JSON.parse(settingsJson);
      settings = { ...settings, ...savedSettings };
    }
  } catch (error) {
    console.error('Error loading settings for SEO:', error);
  }

  const content = `
    <!-- Hero Section -->
    <section class="hero">
      <div class="container" style="position: relative; z-index: 1;">
        <h1>${t('home.heroTitle', lang)}</h1>
        <p id="hero-subtitle">${t('home.heroSubtitle', lang)}</p>
        <div class="hero-buttons">
          <a href="/products?lang=${lang}" class="btn btn-primary">&#128269; ${t('home.browseProducts', lang)}</a>
          <a href="/contact?lang=${lang}" class="btn btn-outline">&#128172; ${t('home.contactUs', lang)}</a>
        </div>
        <div class="hero-stats">
          <span class="stat-badge">&#128187; <strong>10,000+</strong> ${lang === 'zh' ? '源码' : 'Projects'}</span>
          <span class="stat-badge">&#128101; <strong>500+</strong> ${lang === 'zh' ? '开发者' : 'Developers'}</span>
          <span class="stat-badge">&#128640; <strong>30+</strong> ${lang === 'zh' ? '技术栈' : 'Tech Stacks'}</span>
        </div>
      </div>
    </section>

    <!-- Platform Intro -->
    <section class="container" style="margin-top: 5rem;">
      <h2 class="section-title">${t('home.aboutCompany', lang)}</h2>
      <p class="section-subtitle" id="company-intro">
        ${t('home.companyIntro', lang)}
      </p>
    </section>

    <!-- Platform Advantages -->
    <section class="container" style="margin-top: 3rem;">
      <h2 class="section-title">${t('home.whyChooseUs', lang)}</h2>
      <p class="section-subtitle">${lang === 'zh' ? '四大核心优势，为您的开发保驾护航' : 'Four core advantages to power your development'}</p>
      <div class="grid grid-4">
        <div class="feature-card">
          <div class="feature-icon">&#9989;</div>
          <h3>${t('home.premiumQuality', lang)}</h3>
          <p>${t('home.premiumQualityDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#128451;</div>
          <h3>${t('home.globalReach', lang)}</h3>
          <p>${t('home.globalReachDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#128295;</div>
          <h3>${t('home.expertService', lang)}</h3>
          <p>${t('home.expertServiceDesc', lang)}</p>
        </div>
        <div class="feature-card">
          <div class="feature-icon">&#9889;</div>
          <h3>${t('home.fastDelivery', lang)}</h3>
          <p>${t('home.fastDeliveryDesc', lang)}</p>
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="container" style="margin-top: 5rem; margin-bottom: 3rem;">
      <h2 class="section-title">${t('home.featuredProducts', lang)}</h2>
      <p class="section-subtitle">${lang === 'zh' ? '精选热门源码，助力快速开发' : 'Hand-picked source code to accelerate development'}</p>
      <div id="featured-products" class="grid grid-3">
        <div class="spinner"></div>
      </div>
      <div style="text-align: center; margin-top: 3rem;">
        <a href="/products?lang=${lang}" class="btn btn-primary">${t('home.viewAllProducts', lang)} &rarr;</a>
      </div>
    </section>

    <!-- CTA Section -->
    <section class="container" style="margin-top: 2rem; margin-bottom: 4rem; text-align: center;">
      <div style="background: var(--gradient-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 3rem 2rem; max-width: 800px; margin: 0 auto;">
        <div style="font-size: 2.5rem; margin-bottom: 1rem;">&#128640;</div>
        <h2 style="font-size: 1.5rem; color: var(--text-primary); margin-bottom: 0.75rem;">
          ${lang === 'zh' ? '有源码要出售？' : 'Have code to sell?'}
        </h2>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem; max-width: 500px; margin-left: auto; margin-right: auto;">
          ${lang === 'zh' ? '加入我们的开发者社区，将您的优质源码展示给全球买家' : 'Join our developer community and showcase your code to global buyers'}
        </p>
        <a href="/contact?lang=${lang}" class="btn btn-accent">${t('home.contactUs', lang)} &rarr;</a>
      </div>
    </section>
  `;

  const scripts = `
    <script>
      async function loadFeaturedProducts() {
        try {
          const response = await API.get('/products/featured');
          const products = response.data || [];
          const container = document.getElementById('featured-products');

          if (products.length === 0) {
            container.innerHTML = '<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">' + __('home.noFeatured') + '</p>';
            return;
          }

          container.innerHTML = products.slice(0, 6).map(product => \`
            <div class="card">
              <div class="card-image-wrapper">
                <img src="\${product.image_url || 'https://placehold.co/400x240/E2E8F0/64748B?text=' + encodeURIComponent(__('products.noImage'))}"
                  alt="\${product.name}" class="card-image"
                  onerror="this.src='https://placehold.co/400x240/E2E8F0/64748B?text='+encodeURIComponent(__('products.imageNotFound'))">
                \${product.is_featured ? '<span class="card-badge card-badge-featured">' + (window.__LANG__ === 'zh' ? '推荐' : 'Featured') + '</span>' : ''}
              </div>
              <div class="card-content">
                <div class="card-meta">
                  <span style="background: var(--primary); color: #fff; padding: 0.2rem 0.6rem; border-radius: 1rem; font-size: 0.8rem; font-weight: 500;">
                    \${product.category || __('products.general')}
                  </span>
                </div>
                <h3 class="card-title">\${product.name}</h3>
                <p class="card-description">\${product.description || __('home.noDescription')}</p>
                <div class="card-footer">
                  \${product.price ? '<span class="card-price">' + product.price + '</span>' : '<span class="card-price-free">' + __('products.free') + '</span>'}
                  <a href="/products/\${product.id}?lang=${lang}" class="btn btn-outline" style="padding:0.45rem 1rem;font-size:0.85rem;">\${__('home.viewDetails')} &rarr;</a>
                </div>
              </div>
            </div>
          \`).join('');
        } catch (error) {
          console.error('Error loading featured products:', error);
          document.getElementById('featured-products').innerHTML =
            '<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">' + __('home.unableToLoad') + '</p>';
        }
      }

      async function loadHomeSettings() {
        try {
          const response = await API.get('/settings');
          if (response.success) {
            const s = response.data;
            const heroSubtitle = document.getElementById('hero-subtitle');
            if (heroSubtitle && s.site_description) heroSubtitle.textContent = s.site_description;
            const companyIntro = document.getElementById('company-intro');
            if (companyIntro && s.company_intro) companyIntro.textContent = s.company_intro;
          }
        } catch (error) { console.error('Error loading home settings:', error); }
      }

      loadFeaturedProducts();
      loadHomeSettings();
    </script>
  `;

  const html = createLayout(
    settings.site_name,
    content,
    lang,
    scripts,
    settings.site_description,
    false
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=60',
    },
  });
}
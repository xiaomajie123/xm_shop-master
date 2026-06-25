/**
 * Products Page - XM源码集市
 * Displays all products with search and filtering options
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function productsPage(env, lang = 'zh') {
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
        <h1>${t('products.title', lang)}</h1>
        <p>${t('products.subtitle', lang)}</p>
      </div>
    </section>

    <!-- Filter Bar -->
    <section class="container" style="margin-top: 2rem; margin-bottom: 2rem;">
      <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 1.25rem 1.5rem; border-radius: var(--radius-lg); box-shadow: var(--shadow);">
        <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
          <label style="font-weight: 600; color: var(--text-primary); font-size: 0.95rem; white-space: nowrap;">${t('products.category', lang)}</label>
          <select id="category-filter" class="form-select" style="max-width: 200px;">
            <option value="">${t('products.allCategories', lang)}</option>
          </select>
          <div style="flex: 1; min-width: 200px; display: flex; gap: 0.5rem;">
            <input type="text" id="search-input" placeholder="${t('products.searchPlaceholder', lang)}" class="form-input" style="flex: 1;" autocomplete="off" />
            <button id="search-btn" class="btn btn-primary">${t('products.search', lang)}</button>
          </div>
          <span id="results-count" style="color: var(--text-muted); font-size: 0.85rem; white-space: nowrap;"></span>
        </div>
      </div>
    </section>

    <!-- Products Grid -->
    <section class="container" style="margin-bottom: 4rem;">
      <div id="products-container" class="grid grid-3">
        <div class="spinner"></div>
      </div>
      <div id="no-results" style="display: none; text-align: center; padding: 4rem 2rem;">
        <div style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.4;">&#128269;</div>
        <p style="color: var(--text-secondary); font-size: 1.1rem;">${t('products.noResults', lang)}</p>
      </div>
    </section>
  `;

  const scripts = `
    <script>
      let allProducts = [];

      function loadCategories(products) {
        const categories = [...new Set(products.map(p => p.category).filter(c => c))];
        const select = document.getElementById('category-filter');
        while (select.options.length > 1) select.remove(1);
        categories.forEach(cat => {
          const opt = document.createElement('option');
          opt.value = cat;
          opt.textContent = cat;
          select.appendChild(opt);
        });
      }

      async function loadProducts() {
        try {
          const response = await API.get('/products');
          allProducts = response.data || [];
          loadCategories(allProducts);
          displayProducts(allProducts);
        } catch (error) {
          console.error('Error loading products:', error);
          document.getElementById('products-container').innerHTML =
            '<p style="text-align: center; color: var(--text-secondary); grid-column: 1/-1;">' + __('products.unableToLoad') + '</p>';
        }
      }

      function displayProducts(products) {
        var container = document.getElementById('products-container');
        var noResults = document.getElementById('no-results');
        var resultsCount = document.getElementById('results-count');

        if (resultsCount) {
          resultsCount.textContent = products.length + ' ' + __('products.resultsFound');
        }

        if (products.length === 0) {
          container.innerHTML = '';
          noResults.style.display = 'block';
          return;
        }

        noResults.style.display = 'none';
        container.innerHTML = products.map(product => \`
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
              <p class="card-description">\${product.description || __('products.noDescription')}</p>
              <div class="card-footer">
                \${product.price ? '<span class="card-price">' + product.price + '</span>' : '<span class="card-price-free">' + __('products.free') + '</span>'}
                <a href="/products/\${product.id}?lang=${lang}" class="btn btn-outline" style="padding:0.45rem 1rem;font-size:0.85rem;">\${__('products.viewDetails')} &rarr;</a>
              </div>
            </div>
          </div>
        \`).join('');
      }

      function filterProducts() {
        const category = document.getElementById('category-filter').value;
        const searchTerm = document.getElementById('search-input').value.toLowerCase();
        const filtered = allProducts.filter(product => {
          const matchesCategory = !category || product.category === category;
          const matchesSearch = !searchTerm ||
            product.name.toLowerCase().includes(searchTerm) ||
            (product.description && product.description.toLowerCase().includes(searchTerm));
          return matchesCategory && matchesSearch;
        });
        displayProducts(filtered);
      }

      document.getElementById('category-filter').addEventListener('change', filterProducts);
      document.getElementById('search-input').addEventListener('input', filterProducts);
      document.getElementById('search-btn').addEventListener('click', filterProducts);
      document.getElementById('search-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') filterProducts();
      });

      loadProducts();

      const descStyle = document.createElement('style');
      descStyle.textContent = '.card-description { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; line-height: 1.5; }';
      document.head.appendChild(descStyle);
    </script>
  `;

  const html = createLayout(
    `${t('products.title', lang)} - ${siteName}`,
    content,
    lang,
    scripts,
    `${t('products.subtitle', lang)} - ${siteName}`,
    false
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=60',
    },
  });
}
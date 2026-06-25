/**
 * Products Page
 * Displays all products with filtering options
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function productsPage(env, lang = 'zh') {
  // Load settings from KV for SEO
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
    <section class="hero" style="padding: 3rem 2rem;">
      <div class="container">
        <h1>${t('products.title', lang)}</h1>
        <p>${t('products.subtitle', lang)}</p>
      </div>
    </section>

    <!-- Products Section -->
    <section class="container" style="margin-top: 2rem; margin-bottom: 3rem;">
      <!-- Filter Bar -->
      <div style="background: white; padding: 1.5rem; border-radius: 0.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1); margin-bottom: 2rem;">
        <div style="display: flex; gap: 1rem; flex-wrap: wrap; align-items: center;">
          <label style="font-weight: 500;">${t('products.category', lang)}</label>
          <select id="category-filter" class="form-input" style="max-width: 200px;">
            <option value="">${t('products.allCategories', lang)}</option>
          </select>
          <div style="flex: 1; min-width: 200px; position: relative;">
            <input
              type="text"
              id="search-input"
              placeholder="${t('products.searchPlaceholder', lang)}"
              class="form-input"
              style="width: 100%;"
              autocomplete="off"
            />
            <span id="search-clear" style="position: absolute; right: 10px; top: 50%; transform: translateY(-50%); cursor: pointer; color: var(--text-light); display: none; font-size: 1.2rem;">&times;</span>
          </div>
          <div id="search-info" style="display: none; color: var(--text-light); font-size: 0.85rem; white-space: nowrap;"></div>
        </div>
      </div>

      <!-- Products Grid -->
      <div id="products-container" class="grid grid-3">
        <div class="spinner"></div>
      </div>

      <!-- No Results Message -->
      <div id="no-results" style="display: none; text-align: center; padding: 3rem;">
        <p style="color: var(--text-light); font-size: 1.2rem;">${t('products.noResults', lang)}</p>
      </div>
    </section>
  `;

  const scripts = `
    <script>
      let allProducts = [];
      let currentSearchTerm = '';
      let currentCategory = '';
      let searchDebounceTimer = null;

      // 从URL读取搜索参数
      function readUrlParams() {
        const params = new URLSearchParams(window.location.search);
        currentSearchTerm = params.get('q') || params.get('search') || '';
        currentCategory = params.get('category') || '';
      }

      // 同步搜索参数到URL
      function syncUrlParams() {
        const params = new URLSearchParams(window.location.search);
        if (currentSearchTerm) {
          params.set('q', currentSearchTerm);
        } else {
          params.delete('q');
        }
        if (currentCategory) {
          params.set('category', currentCategory);
        } else {
          params.delete('category');
        }
        const newUrl = window.location.pathname + (params.toString() ? '?' + params.toString() : '');
        window.history.replaceState({}, '', newUrl);
      }

      // 高亮搜索词
      function highlightText(text, keyword) {
        if (!keyword || !text) return escapeHtml(text);
        const escaped = escapeHtml(text);
        const words = keyword.split(/\\s+/).filter(w => w.length > 0);
        let result = escaped;
        words.forEach(word => {
          const escapedWord = word.replace(/[.*+?^$\${}()|[\\]\\\\]/g, '\\\\$&');
          const regex = new RegExp(\`(\${escapedWord})\`, 'gi');
          result = result.replace(regex, '<mark style="background: #fef08a; padding: 0 2px; border-radius: 2px;">$1</mark>');
        });
        return result;
      }

      function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
      }

      // Load categories dynamically
      function loadCategories(products) {
        const categories = [...new Set(products.map(p => p.category).filter(c => c))];
        const categoryFilter = document.getElementById('category-filter');
        // 保留"全部分类"选项，清空后面动态添加的
        while (categoryFilter.options.length > 1) {
          categoryFilter.remove(1);
        }
        categories.forEach(category => {
          const option = document.createElement('option');
          option.value = category;
          option.textContent = category;
          categoryFilter.appendChild(option);
        });
        // 恢复URL中的分类选中状态
        if (currentCategory) {
          categoryFilter.value = currentCategory;
        }
      }

      // 加载所有产品（首次加载用，填充分类列表）
      async function loadAllForCategories() {
        try {
          const response = await API.get('/products');
          allProducts = response.data || [];
          loadCategories(allProducts);
        } catch (error) {
          console.error('Error loading categories:', error);
        }
      }

      // 服务端搜索
      async function serverSideSearch() {
        const container = document.getElementById('products-container');
        const noResults = document.getElementById('no-results');
        const searchInfo = document.getElementById('search-info');
        container.innerHTML = '<div class="spinner"></div>';
        noResults.style.display = 'none';

        // 构建查询参数
        const params = new URLSearchParams();
        if (currentSearchTerm) params.set('q', currentSearchTerm);
        if (currentCategory) params.set('category', currentCategory);

        const queryString = params.toString();
        const endpoint = queryString ? '/products?' + queryString : '/products';

        try {
          const response = await API.get(endpoint);
          const products = response.data || [];

          // 更新搜索信息
          if (currentSearchTerm || currentCategory) {
            searchInfo.style.display = 'block';
            searchInfo.textContent = products.length + ' ' + __('products.resultsFound');
          } else {
            searchInfo.style.display = 'none';
          }

          // 同时更新分类列表（仅在无搜索时保留全局列表）
          if (!currentSearchTerm && !currentCategory) {
            loadCategories(products);
          }

          displayProducts(products);
        } catch (error) {
          console.error('Error loading products:', error);
          container.innerHTML =
            '<p style="text-align: center; color: var(--text-light); grid-column: 1/-1;">' + __('products.unableToLoad') + '</p>';
          searchInfo.style.display = 'none';
        }
      }

      // 执行搜索（防抖300ms）
      function doSearch() {
        syncUrlParams();
        const searchClear = document.getElementById('search-clear');
        searchClear.style.display = currentSearchTerm ? 'block' : 'none';
        serverSideSearch();
      }

      function debouncedSearch() {
        clearTimeout(searchDebounceTimer);
        searchDebounceTimer = setTimeout(doSearch, 300);
      }

      // Display products
      function displayProducts(products) {
        const container = document.getElementById('products-container');
        const noResults = document.getElementById('no-results');

        if (products.length === 0) {
          container.innerHTML = '';
          noResults.style.display = 'block';
          return;
        }

        noResults.style.display = 'none';
        container.innerHTML = products.map(product => \`
          <div class="card">
            <img src="\${product.image_url || 'https://via.placeholder.com/400x300?text=' + __('products.noImage')}" alt="\${product.name}" class="card-image" onerror="this.src='https://via.placeholder.com/400x300?text=' + __('products.imageNotFound')">
            <div class="card-content">
              <div style="margin-bottom: 0.5rem;">
                <span style="background: var(--primary-color); color: white; padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.85rem;">
                  \${product.category || __('products.general')}
                </span>
              </div>
              <h3 class="card-title">\${highlightText(product.name, currentSearchTerm)}</h3>
              <p class="card-description">\${highlightText(product.description || __('products.noDescription'), currentSearchTerm)}</p>
              <a href="/products/\${product.id}" class="btn btn-primary">${t('products.viewDetails', lang)}</a>
            </div>
          </div>
        \`).join('');
      }

      // 事件绑定
      document.getElementById('category-filter').addEventListener('change', function() {
        currentCategory = this.value;
        doSearch();
      });

      const searchInput = document.getElementById('search-input');
      searchInput.addEventListener('input', function() {
        currentSearchTerm = this.value.trim();
        debouncedSearch();
      });

      searchInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          e.preventDefault();
          clearTimeout(searchDebounceTimer);
          doSearch();
        }
        // Escape键清空搜索
        if (e.key === 'Escape') {
          searchInput.value = '';
          currentSearchTerm = '';
          doSearch();
        }
      });

      document.getElementById('search-clear').addEventListener('click', function() {
        searchInput.value = '';
        currentSearchTerm = '';
        doSearch();
        searchInput.focus();
      });

      // 初始化
      readUrlParams();
      searchInput.value = currentSearchTerm;
      document.getElementById('search-clear').style.display = currentSearchTerm ? 'block' : 'none';
      loadAllForCategories();
      serverSideSearch();

      const descriptionStyle = document.createElement('style');
      descriptionStyle.textContent = \`
        .card-description {
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
          text-overflow: ellipsis;
          line-height: 1.5;
        }
        #search-info {
          min-width: 80px;
        }
      \`;
      document.head.appendChild(descriptionStyle);
    </script>
  `;

  const html = createLayout(
    `${t('products.title', lang)} - ${siteName}`,
    content,
    scripts,
    `${t('products.subtitle', lang)} - ${siteName}`,
    false,
    lang
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
    },
  });
}

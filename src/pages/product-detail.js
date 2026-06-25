/**
 * Product Detail Page - XM源码集市
 * Displays detailed information about a specific product
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function productDetailPage(request, env, lang = 'zh') {
  const url = new URL(request.url);
  const productId = url.pathname.split('/').pop();

  // Load product info from database for SEO
  let pageTitle = t('productDetail.products', lang);
  let metaDescription = t('productDetail.noDescription', lang);

  try {
    const product = await env.DB.prepare('SELECT * FROM products WHERE id = ?').bind(productId).first();
    if (product) {
      pageTitle = product.name;
      metaDescription = product.description || product.detailed_description || `${product.name} - Premium source code`;
      if (metaDescription.length > 160) {
        metaDescription = metaDescription.substring(0, 157) + '...';
      }
    }
  } catch (error) {
    console.error('Error loading product for SEO:', error);
  }

  const content = `
    <div id="product-detail" class="container" style="margin-top: 2rem; margin-bottom: 3rem;">
      <div class="spinner"></div>
    </div>

    <!-- Inquiry Modal -->
    <div id="inquiry-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.4); z-index: 9999; padding: 2rem; backdrop-filter: blur(4px);">
      <div style="max-width: 560px; margin: 2rem auto; background: var(--bg-card); border: 1px solid var(--border); border-radius: var(--radius-lg); padding: 2rem; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg);">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
          <h2 style="color: var(--primary); font-size: 1.25rem; margin: 0;">${t('productDetail.inquiryTitle', lang)}</h2>
          <button id="close-modal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary); line-height: 1;">&times;</button>
        </div>
        <form id="inquiry-form">
          <input type="hidden" id="inquiry-product-id" value="${productId}">
          <div class="form-group">
            <label class="form-label">${t('productDetail.yourName', lang)}</label>
            <input type="text" id="inquiry-name" class="form-input" required>
          </div>
          <div class="form-group">
            <label class="form-label">${t('productDetail.email', lang)}</label>
            <input type="email" id="inquiry-email" class="form-input" required>
          </div>
          <div class="form-group">
            <label class="form-label">${t('productDetail.company', lang)}</label>
            <input type="text" id="inquiry-company" class="form-input">
          </div>
          <div class="form-group">
            <label class="form-label">${t('productDetail.phone', lang)}</label>
            <input type="tel" id="inquiry-phone" class="form-input">
          </div>
          <div class="form-group">
            <label class="form-label">${t('productDetail.country', lang)}</label>
            <input type="text" id="inquiry-country" class="form-input">
          </div>
          <div class="form-group">
            <label class="form-label">${t('productDetail.message', lang)}</label>
            <textarea id="inquiry-message" class="form-textarea" required></textarea>
          </div>
          <div style="display: flex; gap: 1rem; margin-top: 1.5rem;">
            <button type="submit" class="btn btn-primary" style="flex: 1;">${t('productDetail.sendInquiry', lang)}</button>
            <button type="button" id="cancel-inquiry" class="btn btn-outline">${t('productDetail.cancel', lang)}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const scripts = `
    <script>
      const productId = "${productId}";

      async function loadProductDetail() {
        try {
          const response = await API.get('/products/' + productId);

          if (!response || !response.success) {
            document.getElementById('product-detail').innerHTML =
              '<p style="text-align: center; color: var(--text-secondary); padding: 3rem;">' + __('productDetail.failedToLoad') + '</p>';
            return;
          }

          const product = response.data;

          if (!product) {
            document.getElementById('product-detail').innerHTML =
              '<p style="text-align: center; color: var(--text-secondary); padding: 3rem;">' + __('productDetail.productNotFound') + '</p>';
            return;
          }

          document.getElementById('product-detail').innerHTML = \`
            <div style="margin-bottom: 1.5rem; font-size: 0.9rem;">
              <a href="/?lang=${lang}" style="color: var(--text-muted); text-decoration: none;">\${__('productDetail.home')}</a>
              <span style="color: var(--text-muted); margin: 0 0.35rem;">/</span>
              <a href="/products?lang=${lang}" style="color: var(--text-muted); text-decoration: none;">\${__('productDetail.products')}</a>
              <span style="color: var(--text-muted); margin: 0 0.35rem;">/</span>
              <span style="color: var(--primary); font-weight: 500;">\${product.name}</span>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; margin-bottom: 2.5rem;">
              <div>
                <div style="border-radius: var(--radius-lg); overflow: hidden; border: 1px solid var(--border); background: var(--bg-input);">
                  <img src="\${product.image_url || 'https://placehold.co/600x400/E2E8F0/64748B?text=' + encodeURIComponent(__('products.noImage'))}"
                    alt="\${product.name}"
                    style="width: 100%; display: block; aspect-ratio: 3/2; object-fit: cover;"
                    onerror="this.src='https://placehold.co/600x400/E2E8F0/64748B?text='+encodeURIComponent(__('products.imageNotFound'))">
                </div>
              </div>

              <div>
                <div style="margin-bottom: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap;">
                  <span style="background: var(--primary); color: #fff; padding: 0.3rem 0.8rem; border-radius: 1rem; font-size: 0.85rem; font-weight: 500;">
                    \${product.category || __('products.general')}
                  </span>
                  \${product.is_featured ? '<span style="background: var(--accent); color: #fff; padding: 0.3rem 0.8rem; border-radius: 1rem; font-size: 0.85rem; font-weight: 500;">' + (window.__LANG__ === 'zh' ? '推荐' : 'Featured') + '</span>' : ''}
                </div>

                <h1 style="font-size: 1.75rem; margin-bottom: 1rem; color: var(--text-primary); line-height: 1.3;">\${product.name}</h1>

                <p style="color: var(--text-secondary); font-size: 1rem; line-height: 1.8; margin-bottom: 2rem;">
                  \${product.description || __('productDetail.noDescription')}
                </p>

                <div style="display: flex; gap: 2rem; margin-bottom: 2rem; flex-wrap: wrap;">
                  <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: var(--primary);">\${product.sales || 0}</div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">\${__('products.sales')}</div>
                  </div>
                  <div style="text-align: center;">
                    <div style="font-size: 1.5rem; font-weight: 700; color: \${product.price ? 'var(--primary)' : 'var(--accent)'};">
                      \${product.price || __('products.free')}
                    </div>
                    <div style="font-size: 0.8rem; color: var(--text-muted);">\${__('products.price')}</div>
                  </div>
                </div>

                <button id="send-inquiry-btn" class="btn btn-primary" style="font-size: 1.05rem; padding: 1rem 2.5rem;">
                  \${__('productDetail.sendInquiry')}
                </button>
              </div>
            </div>

            <div style="display: grid; grid-template-columns: 1.5fr 1fr; gap: 1.5rem; margin-bottom: 1.5rem;">
              <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 2rem; border-radius: var(--radius-lg); box-shadow: var(--shadow);">
                <h2 style="font-size: 1.15rem; margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                  &#128214; \${__('productDetail.productDescription')}
                </h2>
                <p style="color: var(--text-secondary); line-height: 1.9; white-space: pre-line;">
                  \${product.detailed_description || product.description || __('productDetail.noDetailedDescription')}
                </p>
              </div>
              <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 1.5rem; border-radius: var(--radius-lg); align-self: start; box-shadow: var(--shadow);">
                <h2 style="font-size: 1rem; margin-bottom: 1rem; color: var(--primary); display: flex; align-items: center; gap: 0.5rem;">
                  &#9881; \${__('productDetail.specifications')}
                </h2>
                \${product.specifications ? '<pre style="color: var(--text-secondary); line-height: 2; white-space: pre-line; font-family: inherit; font-size: 0.9rem; margin: 0;">' + product.specifications + '</pre>' : '<p style="color: var(--text-muted); font-size: 0.9rem;">' + __('productDetail.noDescription') + '</p>'}
              </div>
            </div>
          \`;

          document.getElementById('send-inquiry-btn').addEventListener('click', openInquiryModal);

        } catch (error) {
          console.error('Error loading product:', error);
          document.getElementById('product-detail').innerHTML =
            '<p style="text-align: center; color: var(--text-secondary); padding: 3rem;">' + __('productDetail.unableToLoad') + '</p>';
        }
      }

      function openInquiryModal() {
        document.getElementById('inquiry-modal').style.display = 'block';
        document.body.style.overflow = 'hidden';
      }

      function closeInquiryModal() {
        document.getElementById('inquiry-modal').style.display = 'none';
        document.body.style.overflow = 'auto';
      }

      document.getElementById('inquiry-form').addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = {
          product_id: parseInt(document.getElementById('inquiry-product-id').value),
          name: document.getElementById('inquiry-name').value,
          email: document.getElementById('inquiry-email').value,
          company: document.getElementById('inquiry-company').value,
          phone: document.getElementById('inquiry-phone').value,
          country: document.getElementById('inquiry-country').value,
          message: document.getElementById('inquiry-message').value,
        };
        try {
          await API.post('/inquiries', formData);
          showNotification(__('productDetail.inquirySent'), 'success');
          closeInquiryModal();
          document.getElementById('inquiry-form').reset();
        } catch (error) {
          console.error('Error sending inquiry:', error);
          showNotification(__('productDetail.inquiryFailed'), 'error');
        }
      });

      document.getElementById('close-modal').addEventListener('click', closeInquiryModal);
      document.getElementById('cancel-inquiry').addEventListener('click', closeInquiryModal);
      document.getElementById('inquiry-modal').addEventListener('click', (e) => {
        if (e.target.id === 'inquiry-modal') closeInquiryModal();
      });

      loadProductDetail();

      const rs = document.createElement('style');
      rs.textContent = '@media (max-width: 768px) { #product-detail > div:nth-child(2) { grid-template-columns: 1fr !important; } }';
      document.head.appendChild(rs);
    </script>
  `;

  const html = createLayout(
    pageTitle,
    content,
    lang,
    scripts,
    metaDescription,
    false
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
      'Cache-Control': 'public, max-age=60',
    },
  });
}
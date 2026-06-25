/**
 * Product Detail Page
 * Displays detailed information about a specific product
 */

import { createLayout } from './layout';
import { t } from '../utils/i18n';

export async function productDetailPage(request, env, lang = 'zh') {
  const url = new URL(request.url);
  const productId = url.pathname.split('/').pop();

  // Load product info from database for SEO
  let pageTitle = t('productDetail.productDescription', lang);
  let metaDescription = '';

  try {
    const product = await env.DB.prepare('SELECT * FROM products WHERE id = ?').bind(productId).first();
    if (product) {
      pageTitle = product.name;
      metaDescription = product.description || product.detailed_description || `${product.name}`;
      if (metaDescription.length > 160) {
        metaDescription = metaDescription.substring(0, 157) + '...';
      }
    }
  } catch (error) {
    console.error('Error loading product for SEO:', error);
  }

  const content = `
    <!-- Product Detail Container -->
    <div id="product-detail" class="container" style="margin-top: 2rem; margin-bottom: 3rem;">
      <div class="spinner"></div>
    </div>

    <!-- Inquiry Modal -->
    <div id="inquiry-modal" style="display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); z-index: 9999; padding: 2rem;">
      <div style="max-width: 600px; margin: 2rem auto; background: white; border-radius: 0.5rem; padding: 2rem; max-height: 90vh; overflow-y: auto;">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem;">
          <h2 style="color: var(--primary-color);">${t('productDetail.inquiryTitle', lang)}</h2>
          <button id="close-modal" style="background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-light);">&times;</button>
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

          <div style="display: flex; gap: 1rem;">
            <button type="submit" class="btn btn-primary">${t('productDetail.sendInquiry', lang)}</button>
            <button type="button" id="cancel-inquiry" class="btn" style="background: #6b7280; color: white;">${t('productDetail.cancel', lang)}</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const scripts = `
    <script>
      const productId = "${productId}";

      // Load product details
      async function loadProductDetail() {
        try {
          const response = await API.get(\`/products/\${productId}\`);

          if (!response || !response.success) {
            document.getElementById('product-detail').innerHTML =
              '<p style="text-align: center; color: var(--text-light);">' + __('productDetail.failedToLoad') + '</p>';
            return;
          }

          const product = response.data;

          if (!product) {
            document.getElementById('product-detail').innerHTML =
              '<p style="text-align: center; color: var(--text-light);">' + __('productDetail.productNotFound') + '</p>';
            return;
          }

          document.getElementById('product-detail').innerHTML = \`
            <div style="margin-bottom: 2rem;">
              <a href="/" style="color: var(--text-light); text-decoration: none;">${t('productDetail.home', lang)}</a>
              <span style="color: var(--text-light);"> / </span>
              <a href="/products" style="color: var(--text-light); text-decoration: none;">${t('productDetail.products', lang)}</a>
              <span style="color: var(--text-light);"> / </span>
              <span style="color: var(--primary-color);">\${product.name}</span>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 3rem; margin-bottom: 3rem;">
              <div>
                <img src="\${product.image_url || 'https://via.placeholder.com/600x400?text=No+Image'}" alt="\${product.name}"
                  style="width: 100%; border-radius: 0.5rem; box-shadow: 0 4px 6px rgba(0,0,0,0.1);"
                  onerror="this.src='https://via.placeholder.com/600x400?text=' + __('products.imageNotFound')">
              </div>

              <div>
                <div style="margin-bottom: 1rem;">
                  <span style="background: var(--primary-color); color: white; padding: 0.25rem 0.75rem; border-radius: 1rem; font-size: 0.85rem;">
                    \${product.category || __('products.general')}
                  </span>
                </div>

                <h1 style="font-size: 2rem; margin-bottom: 1rem; color: var(--text-dark);">\${product.name}</h1>

                <p style="color: var(--text-light); font-size: 1.1rem; line-height: 1.8; margin-bottom: 2rem;">
                  \${product.description || __('productDetail.noDescription')}
                </p>

                <button id="send-inquiry-btn" class="btn btn-primary" style="font-size: 1.1rem; padding: 1rem 2rem;">
                  ${t('productDetail.sendInquiry', lang)}
                </button>
              </div>
            </div>

            <div style="background: var(--bg-light); padding: 2rem; border-radius: 0.5rem; margin-bottom: 2rem;">
              <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--primary-color);">${t('productDetail.productDescription', lang)}</h2>
              <p style="color: var(--text-dark); line-height: 1.8; white-space: pre-line;">
                \${product.detailed_description || product.description || __('productDetail.noDetailedDescription')}
              </p>
            </div>

            \${product.specifications ? \`
              <div style="background: white; padding: 2rem; border-radius: 0.5rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
                <h2 style="font-size: 1.5rem; margin-bottom: 1rem; color: var(--primary-color);">${t('productDetail.specifications', lang)}</h2>
                <pre style="color: var(--text-dark); line-height: 2; white-space: pre-line; font-family: inherit;">
\${product.specifications}
                </pre>
              </div>
            \` : ''}
          \`;

          document.getElementById('send-inquiry-btn').addEventListener('click', openInquiryModal);

        } catch (error) {
          console.error('Error loading product:', error);
          document.getElementById('product-detail').innerHTML =
            '<p style="text-align: center; color: var(--text-light);">' + __('productDetail.unableToLoad') + '</p>';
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
        if (e.target.id === 'inquiry-modal') {
          closeInquiryModal();
        }
      });

      loadProductDetail();

      const responsiveStyle = document.createElement('style');
      responsiveStyle.textContent = \`
        @media (max-width: 768px) {
          #product-detail > div:nth-child(2) {
            grid-template-columns: 1fr !important;
          }
        }
      \`;
      document.head.appendChild(responsiveStyle);
    </script>
  `;

  const html = createLayout(
    pageTitle,
    content,
    scripts,
    metaDescription,
    false,
    lang
  );

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
    },
  });
}

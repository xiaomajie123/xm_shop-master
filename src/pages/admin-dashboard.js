/**
 * Admin Dashboard Page - XM源码集市
 */

import { t, getClientTranslations } from '../utils/i18n';

export async function adminDashboard(env, lang = 'zh') {
  const clientTranslations = JSON.stringify(getClientTranslations(lang));

  const html = `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${t('adminDashboard.pageTitle', lang)}</title>
  <style>
    :root {
      --primary: #3B82F6;
      --primary-dark: #2563EB;
      --primary-light: #60A5FA;
      --accent: #10B981;
      --bg-body: #F8FAFC;
      --bg-card: #FFFFFF;
      --bg-input: #F1F5F9;
      --text-primary: #1E293B;
      --text-secondary: #64748B;
      --text-muted: #94A3B8;
      --border: #E2E8F0;
      --success: #10B981;
      --warning: #F59E0B;
      --danger: #EF4444;
      --gradient-accent: linear-gradient(135deg, var(--primary) 0%, #8B5CF6 100%);
      --radius: 0.75rem;
      --radius-sm: 0.5rem;
      --shadow: 0 2px 12px rgba(0,0,0,0.06);
      --shadow-lg: 0 8px 24px rgba(0,0,0,0.1);
      --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      line-height: 1.6;
      color: var(--text-primary);
      background: var(--bg-body);
    }
    .btn {
      display: inline-flex; align-items: center; gap: 0.5rem;
      padding: 0.6rem 1.25rem; border-radius: 2rem; text-decoration: none;
      font-weight: 600; font-size: 0.9rem; transition: var(--transition); border: none; cursor: pointer;
    }
    .btn-primary { background: var(--gradient-accent); color: white; box-shadow: 0 4px 15px rgba(59,130,246,0.3); }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 6px 25px rgba(59,130,246,0.4); }
    .btn-outline { background: transparent; color: var(--text-primary); border: 1px solid var(--border); }
    .btn-outline:hover { border-color: var(--primary); background: rgba(59,130,246,0.05); }
    .btn-danger { background: var(--danger); color: white; }
    .btn-danger:hover { background: #dc2626; }

    .admin-layout { display: flex; min-height: 100vh; }
    .admin-sidebar {
      width: 240px; background: var(--bg-card); border-right: 1px solid var(--border);
      position: fixed; height: 100vh; overflow-y: auto; z-index: 100;
      box-shadow: var(--shadow);
    }
    .admin-content {
      flex: 1; margin-left: 240px; padding: 2rem;
      background: var(--bg-body); min-height: 100vh;
    }
    .sidebar-brand {
      padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border);
      font-size: 1.05rem; font-weight: 700;
      color: var(--primary);
      display: flex; align-items: center;
    }
    .sidebar-nav { list-style: none; padding: 1rem 0; }
    .sidebar-nav a {
      display: flex; align-items: center; gap: 0.75rem;
      padding: 0.85rem 1.5rem; color: var(--text-secondary);
      text-decoration: none; transition: var(--transition); font-size: 0.9rem;
    }
    .sidebar-nav a:hover, .sidebar-nav a.active {
      background: rgba(59,130,246,0.05); color: var(--primary);
    }
    .admin-header {
      background: var(--bg-card); border: 1px solid var(--border);
      padding: 1.25rem 1.5rem; margin-bottom: 1.5rem; border-radius: var(--radius);
      display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;
    }
    .stat-card {
      background: var(--bg-card); border: 1px solid var(--border);
      padding: 1.5rem; border-radius: var(--radius);
      box-shadow: var(--shadow);
    }
    .stat-card h3 { color: var(--text-secondary); font-size: 0.85rem; font-weight: 500; margin-bottom: 0.5rem; }
    .stat-card .stat-value { font-size: 2rem; font-weight: 700; color: var(--primary); }
    .table-container {
      background: var(--bg-card); border: 1px solid var(--border);
      border-radius: var(--radius); overflow-x: auto;
    }
    .table { width: 100%; border-collapse: collapse; }
    .table th { background: var(--bg-input); padding: 0.85rem 1rem; text-align: left; font-weight: 600; color: var(--text-secondary); font-size: 0.85rem; border-bottom: 1px solid var(--border); }
    .table td { padding: 0.85rem 1rem; border-bottom: 1px solid var(--border); font-size: 0.9rem; }
    .table tr:hover { background: rgba(59,130,246,0.03); }
    .badge { display: inline-block; padding: 0.2rem 0.7rem; border-radius: 1rem; font-size: 0.8rem; font-weight: 500; }
    .badge-pending { background: rgba(245,158,11,0.1); color: var(--warning); }
    .badge-processing { background: rgba(59,130,246,0.1); color: var(--primary); }
    .badge-completed { background: rgba(16,185,129,0.1); color: var(--success); }
    .tab-nav { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; border-bottom: 1px solid var(--border); }
    .tab-btn {
      padding: 0.75rem 1.25rem; background: none; border: none;
      border-bottom: 2px solid transparent; color: var(--text-secondary);
      font-weight: 500; cursor: pointer; transition: var(--transition);
    }
    .tab-btn:hover { color: var(--text-primary); }
    .tab-btn.active { color: var(--primary); border-bottom-color: var(--primary); }
    .tab-content { display: none; }
    .tab-content.active { display: block; }

    .modal {
      display: none; position: fixed; z-index: 10000; left: 0; top: 0;
      width: 100%; height: 100%; background: rgba(0,0,0,0.5); overflow-y: auto;
      backdrop-filter: blur(4px);
    }
    .modal.active { display: flex; align-items: center; justify-content: center; padding: 2rem; }
    .modal-content {
      background: var(--bg-card); border: 1px solid var(--border);
      padding: 2rem; border-radius: var(--radius); width: 100%; max-width: 600px;
      max-height: 90vh; overflow-y: auto;
      box-shadow: var(--shadow-xl);
    }
    .modal-header {
      display: flex; justify-content: space-between; align-items: center;
      margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border);
    }
    .modal-header h2 { font-size: 1.25rem; color: var(--primary); }
    .modal-close { background: none; border: none; font-size: 1.5rem; cursor: pointer; color: var(--text-secondary); }
    .modal-close:hover { color: var(--text-primary); }
    .form-group { margin-bottom: 1.25rem; }
    .form-label { display: block; margin-bottom: 0.4rem; font-weight: 500; color: var(--text-primary); font-size: 0.85rem; }
    .form-input, .form-textarea {
      width: 100%; padding: 0.7rem 0.9rem; background: var(--bg-input);
      border: 1px solid var(--border); border-radius: var(--radius-sm);
      color: var(--text-primary); font-size: 0.9rem; transition: var(--transition); font-family: inherit;
    }
    .form-input:focus, .form-textarea:focus { outline: none; border-color: var(--primary); box-shadow: 0 0 0 3px rgba(59,130,246,0.15); }
    .form-textarea { resize: vertical; min-height: 80px; }
    .form-checkbox { display: flex; align-items: center; gap: 0.5rem; }
    .form-checkbox input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--primary); }
    .modal-actions { display: flex; justify-content: flex-end; gap: 0.75rem; margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border); }
    .image-upload-container { margin-bottom: 1.25rem; }
    .image-preview { margin-top: 0.75rem; }
    .image-preview img { max-width: 200px; max-height: 200px; border-radius: var(--radius-sm); border: 1px solid var(--border); }
    .upload-btn-wrapper { position: relative; overflow: hidden; display: inline-block; }
    .upload-btn-wrapper input[type=file] { position: absolute; left: 0; top: 0; opacity: 0; width: 100%; height: 100%; cursor: pointer; }
    .btn-upload { background: var(--primary); color: white; padding: 0.5rem 1rem; border-radius: 2rem; border: none; cursor: pointer; font-weight: 500; }
    .uploading { color: var(--primary-light); font-size: 0.85rem; margin-top: 0.5rem; }
    .grid { display: grid; gap: 1.5rem; }
    .grid-3 { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }

    @media (max-width: 768px) {
      .admin-sidebar { width: 100%; height: auto; position: relative; }
      .admin-content { margin-left: 0; }
      .admin-layout { flex-direction: column; }
    }
    ::-webkit-scrollbar { width: 6px; }
    ::-webkit-scrollbar-track { background: var(--bg-dark); }
    ::-webkit-scrollbar-thumb { background: var(--border); border-radius: 3px; }
  </style>
</head>
<body>
  <div class="admin-layout">
    <aside class="admin-sidebar">
      <div class="sidebar-brand">
        <img src="/logo/logo.png" alt="logo" style="height:28px;width:auto;border-radius:6px;vertical-align:middle;margin-right:0.5rem;" onerror="this.style.display='none'">
        ${t('adminDashboard.brand', lang)}
      </div>
      <ul class="sidebar-nav">
        <li><a href="#" data-tab="overview" class="active">${t('adminDashboard.overview', lang)}</a></li>
        <li><a href="#" data-tab="products">${t('adminDashboard.products', lang)}</a></li>
        <li><a href="#" data-tab="inquiries">${t('adminDashboard.inquiries', lang)}</a></li>
        <li><a href="#" data-tab="settings">${t('adminDashboard.settings', lang)}</a></li>
        <li><a href="#" id="logout-btn">${t('adminDashboard.logout', lang)}</a></li>
      </ul>
    </aside>

    <main class="admin-content">
      <div class="admin-header">
        <div>
          <h1 style="font-size: 1.25rem; margin-bottom: 0.2rem;">${t('adminDashboard.dashboard', lang)}</h1>
          <p style="color: var(--text-secondary); font-size: 0.85rem;">
            ${t('adminDashboard.welcomeBack', lang)} <span id="admin-username">Admin</span>
            <span id="admin-role-indicator" style="margin-left: 0.5rem; padding: 0.2rem 0.5rem; background: var(--primary); color: white; border-radius: 1rem; font-size: 0.7rem; font-weight: 600;">${t('adminDashboard.loading', lang)}</span>
          </p>
        </div>
        <div style="display: flex; gap: 0.75rem;">
          <a href="/" target="_blank" class="btn btn-outline">${t('adminDashboard.preview', lang)}</a>
          <button id="logout-btn-header" class="btn btn-primary">${t('adminDashboard.logoutBtn', lang)}</button>
        </div>
      </div>

      <!-- Overview Tab -->
      <div id="overview-tab" class="tab-content active">
        <div class="grid grid-3" style="margin-bottom: 1.5rem;">
          <div class="stat-card">
            <h3>${t('adminDashboard.totalProducts', lang)}</h3>
            <div class="stat-value" id="stat-products">0</div>
          </div>
          <div class="stat-card">
            <h3>${t('adminDashboard.totalInquiries', lang)}</h3>
            <div class="stat-value" id="stat-inquiries">0</div>
          </div>
          <div class="stat-card">
            <h3>${t('adminDashboard.pendingInquiries', lang)}</h3>
            <div class="stat-value" id="stat-pending">0</div>
          </div>
        </div>
        <h2 style="font-size: 1.1rem; margin-bottom: 1rem; color: var(--text-primary);">${t('adminDashboard.recentInquiries', lang)}</h2>
        <div class="table-container">
          <table class="table">
            <thead>
              <tr>
                <th>${t('adminDashboard.name', lang)}</th>
                <th>${t('adminDashboard.email', lang)}</th>
                <th>${t('adminDashboard.product', lang)}</th>
                <th>${t('adminDashboard.status', lang)}</th>
                <th>${t('adminDashboard.date', lang)}</th>
              </tr>
            </thead>
            <tbody id="recent-inquiries-tbody">
              <tr><td colspan="5" style="text-align: center; color: var(--text-muted);">${t('adminDashboard.loading', lang)}</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Products Tab -->
      <div id="products-tab" class="tab-content">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.25rem; flex-wrap: wrap; gap: 0.5rem;">
          <h2 style="font-size: 1.1rem; color: var(--text-primary);">${t('adminDashboard.manageProducts', lang)}</h2>
          <button id="add-product-btn" class="btn btn-primary">${t('adminDashboard.addProduct', lang)}</button>
        </div>
        <div class="table-container">
          <div id="products-list">${t('adminDashboard.loading', lang)}</div>
        </div>
      </div>

      <!-- Inquiries Tab -->
      <div id="inquiries-tab" class="tab-content">
        <h2 style="font-size: 1.1rem; margin-bottom: 1.25rem; color: var(--text-primary);">${t('adminDashboard.manageInquiries', lang)}</h2>
        <div class="table-container">
          <div id="inquiries-list">${t('adminDashboard.loading', lang)}</div>
        </div>
      </div>

      <!-- Settings Tab -->
      <div id="settings-tab" class="tab-content">
        <h2 style="font-size: 1.1rem; margin-bottom: 1.25rem; color: var(--text-primary);">${t('adminDashboard.websiteSettings', lang)}</h2>
        <div style="background: var(--bg-card); border: 1px solid var(--border); padding: 2rem; border-radius: var(--radius); max-width: 800px;">
          <form id="settings-form">
            <h3 style="font-size: 1rem; margin-bottom: 1rem; color: var(--primary-light); border-bottom: 1px solid var(--border); padding-bottom: 0.5rem;">${t('adminDashboard.basicInfo', lang)}</h3>
            <div class="form-group">
              <label class="form-label" for="settings-site-name">${t('adminDashboard.websiteName', lang)}</label>
              <input type="text" id="settings-site-name" name="site_name" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label" for="settings-site-description">${t('adminDashboard.websiteDescription', lang)}</label>
              <textarea id="settings-site-description" name="site_description" class="form-textarea"></textarea>
            </div>
            <div class="form-group">
              <label class="form-label" for="settings-company-intro">${t('adminDashboard.companyIntroduction', lang)}</label>
              <textarea id="settings-company-intro" name="company_intro" class="form-textarea"></textarea>
            </div>

            <h3 style="font-size: 1rem; margin: 1.5rem 0 1rem; color: var(--primary-light); border-bottom: 1px solid var(--border); padding-bottom: 0.5rem;">${t('adminDashboard.contactInfo', lang)}</h3>
            <div class="form-group">
              <label class="form-label" for="settings-email">${t('adminDashboard.notificationEmail', lang)}</label>
              <input type="email" id="settings-email" name="email" class="form-input" placeholder="${t('adminDashboard.notificationEmailPlaceholder', lang)}">
            </div>
            <div class="form-group">
              <label class="form-label" for="settings-phone">${t('contact.phone', lang)}</label>
              <input type="text" id="settings-phone" name="phone" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label" for="settings-address">${t('contact.address', lang)}</label>
              <input type="text" id="settings-address" name="address" class="form-input">
            </div>

            <h3 style="font-size: 1rem; margin: 1.5rem 0 1rem; color: var(--primary-light); border-bottom: 1px solid var(--border); padding-bottom: 0.5rem;">${t('adminDashboard.socialLinks', lang)}</h3>
            <div class="form-group">
              <label class="form-label" for="settings-linkedin">${t('adminDashboard.linkedinUrl', lang)}</label>
              <input type="url" id="settings-linkedin" name="linkedin" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label" for="settings-facebook">${t('adminDashboard.facebookUrl', lang)}</label>
              <input type="url" id="settings-facebook" name="facebook" class="form-input">
            </div>
            <div class="form-group">
              <label class="form-label" for="settings-twitter">${t('adminDashboard.twitterUrl', lang)}</label>
              <input type="url" id="settings-twitter" name="twitter" class="form-input">
            </div>

            <div style="margin-top: 1.5rem; padding-top: 1.25rem; border-top: 1px solid var(--border);">
              <button type="submit" id="save-settings-btn" class="btn btn-primary" style="margin-right: 0.75rem;">${t('adminDashboard.saveSettings', lang)}</button>
              <button type="button" class="btn btn-outline" onclick="loadSettings()">${t('adminDashboard.reset', lang)}</button>
            </div>
          </form>
        </div>
      </div>
    </main>
  </div>

  <!-- Product Modal -->
  <div id="product-modal" class="modal">
    <div class="modal-content">
      <div class="modal-header">
        <h2 id="modal-title">${t('adminDashboard.editProduct', lang)}</h2>
        <button class="modal-close" onclick="closeProductModal()">&times;</button>
      </div>
      <form id="product-form">
        <input type="hidden" id="product-id" name="id">
        <div class="form-group">
          <label class="form-label" for="product-name">${t('adminDashboard.productName', lang)}</label>
          <input type="text" id="product-name" name="name" class="form-input" required>
        </div>
        <div class="form-group">
          <label class="form-label" for="product-category">${t('adminDashboard.category', lang)}</label>
          <input type="text" id="product-category" name="category" class="form-input" placeholder="${t('adminDashboard.categoryPlaceholder', lang)}">
        </div>
        <div class="form-group">
          <label class="form-label" for="product-description">${t('adminDashboard.shortDescription', lang)}</label>
          <textarea id="product-description" name="description" class="form-textarea" placeholder="${t('adminDashboard.shortDescriptionPlaceholder', lang)}"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="product-detailed-description">${t('adminDashboard.detailedDescription', lang)}</label>
          <textarea id="product-detailed-description" name="detailed_description" class="form-textarea" placeholder="${t('adminDashboard.detailedDescriptionPlaceholder', lang)}"></textarea>
        </div>
        <div class="form-group">
          <label class="form-label" for="product-specifications">${t('adminDashboard.specifications', lang)}</label>
          <textarea id="product-specifications" name="specifications" class="form-textarea" placeholder="${t('adminDashboard.specificationsPlaceholder', lang)}"></textarea>
        </div>
        <div class="image-upload-container">
          <label class="form-label">${t('adminDashboard.productImage', lang)}</label>
          <div class="upload-btn-wrapper">
            <button type="button" class="btn-upload">${t('adminDashboard.chooseImage', lang)}</button>
            <input type="file" id="image-upload" accept="image/*" onchange="handleImageUpload(event)">
          </div>
          <div id="upload-status" class="uploading" style="display: none;">${t('adminDashboard.uploading', lang)}</div>
          <div id="image-preview" class="image-preview"></div>
        </div>
        <div class="form-group">
          <label class="form-label" for="product-image-url">${t('adminDashboard.imageUrl', lang)}</label>
          <input type="url" id="product-image-url" name="image_url" class="form-input" placeholder="${t('adminDashboard.imageUrlPlaceholder', lang)}" readonly>
        </div>
        <div class="form-group">
          <label class="form-checkbox">
            <input type="checkbox" id="product-is-featured" name="is_featured">
            <span>${t('adminDashboard.featuredProduct', lang)}</span>
          </label>
        </div>
        <div class="form-group">
          <label class="form-checkbox">
            <input type="checkbox" id="product-is-active" name="is_active" checked>
            <span>${t('adminDashboard.activeStatus', lang)}</span>
          </label>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-outline" onclick="closeProductModal()">${t('adminDashboard.cancel', lang)}</button>
          <button type="submit" class="btn btn-primary">${t('adminDashboard.saveProduct', lang)}</button>
        </div>
      </form>
    </div>
  </div>

  <script>
    window.__LANG__ = '${lang}';
    window.__T__ = ${clientTranslations};
    function __(key, params) {
      var val = window.__T__[key];
      if (!val) return key;
      if (params) {
        return val.replace(/\\{\\{(\\w+)\\}\\}/g, function(_, name) {
          return params[name] !== undefined ? params[name] : '{{' + name + '}}';
        });
      }
      return val;
    }

    function showNotification(message, type) {
      type = type || 'info';
      var bg = type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--primary)';
      var el = document.createElement('div');
      el.style.cssText = 'position:fixed;top:20px;right:20px;padding:1rem 1.5rem;border-radius:0.5rem;color:white;font-weight:500;box-shadow:0 8px 40px rgba(0,0,0,0.4);z-index:99999;animation:slideIn 0.3s ease-out;background:' + bg;
      el.textContent = message;
      document.body.appendChild(el);
      setTimeout(function() { el.style.animation = 'slideOut 0.3s ease-out'; setTimeout(function() { el.remove(); }, 300); }, 3000);
    }
    var animStyle = document.createElement('style');
    animStyle.textContent = '@keyframes slideIn{from{transform:translateX(100%);opacity:0}to{transform:translateX(0);opacity:1}}@keyframes slideOut{from{transform:translateX(0);opacity:1}to{transform:translateX(100%);opacity:0}}';
    document.head.appendChild(animStyle);

    const token = localStorage.getItem('admin_token');
    const userRole = localStorage.getItem('admin_role') || 'admin';
    const isSuperAdmin = userRole === 'super_admin';
    if (!token) { window.location.href = '/admin/login'; }

    function authFetch(url, options) {
      options = options || {};
      options.headers = options.headers || {};
      options.headers['Authorization'] = 'Bearer ' + token;
      return fetch(url, options).then(function(r) { return r.json(); });
    }

    const API = {
      baseURL: '/api',
      get: function(endpoint) { return authFetch(this.baseURL + endpoint); },
      post: function(endpoint, data) {
        return authFetch(this.baseURL + endpoint, {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
        });
      },
      put: function(endpoint, data) {
        return authFetch(this.baseURL + endpoint, {
          method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data),
        });
      },
      delete: function(endpoint) {
        return authFetch(this.baseURL + endpoint, { method: 'DELETE' });
      },
    };

    API.post('/admin/verify', { token }).then(function(r) {
      if (r.success && r.data.user) {
        localStorage.setItem('admin_role', r.data.user.role || 'admin');
        var ri = document.getElementById('admin-role-indicator');
        if (ri) ri.textContent = r.data.user.role === 'super_admin' ? __('adminDashboard.superAdmin') : __('adminDashboard.admin');
      }
    }).catch(function() {
      localStorage.removeItem('admin_token'); localStorage.removeItem('admin_role');
      window.location.href = '/admin/login';
    });

    function logout() { localStorage.removeItem('admin_token'); localStorage.removeItem('admin_role'); window.location.href = '/admin/login'; }
    document.getElementById('logout-btn').addEventListener('click', function(e) { e.preventDefault(); logout(); });
    document.getElementById('logout-btn-header').addEventListener('click', logout);

    // Tab nav
    document.querySelectorAll('[data-tab]').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.preventDefault();
        var tabName = btn.getAttribute('data-tab');
        document.querySelectorAll('[data-tab]').forEach(function(b) { b.classList.remove('active'); });
        document.querySelectorAll('.tab-content').forEach(function(c) { c.classList.remove('active'); });
        btn.classList.add('active');
        document.getElementById(tabName + '-tab').classList.add('active');
        if (tabName === 'products') loadProducts();
        else if (tabName === 'inquiries') loadInquiries();
        else if (tabName === 'settings') loadSettings();
      });
    });

    // Stats
    async function loadDashboardStats() {
      try {
        var r = await API.get('/admin/stats');
        if (r.success) {
          document.getElementById('stat-products').textContent = r.data.total_products || 0;
          document.getElementById('stat-inquiries').textContent = r.data.total_inquiries || 0;
          document.getElementById('stat-pending').textContent = r.data.pending_inquiries || 0;
          var tbody = document.getElementById('recent-inquiries-tbody');
          if (r.data.recent_inquiries && r.data.recent_inquiries.length > 0) {
            tbody.innerHTML = r.data.recent_inquiries.map(function(i) {
              return '<tr><td>' + i.name + '</td><td>' + i.email + '</td><td>' + (i.product_name || __('adminDashboard.generalInquiry')) + '</td><td><span class="badge badge-' + i.status + '">' + (__('adminDashboard.' + i.status) || i.status) + '</span></td><td>' + new Date(i.created_at).toLocaleDateString() + '</td></tr>';
            }).join('');
          } else {
            tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;color:var(--text-muted);">' + __('adminDashboard.noRecentInquiries') + '</td></tr>';
          }
        }
      } catch(e) { console.error('Error loading stats:', e); }
    }

    // Products
    async function loadProducts() {
      try {
        var r = await API.get('/products');
        if (r.success) {
          var products = r.data || [];
          var container = document.getElementById('products-list');
          if (products.length === 0) {
            container.innerHTML = '<p style="padding:2rem;text-align:center;color:var(--text-muted);">' + __('adminDashboard.noProducts') + '</p>';
            return;
          }
          container.innerHTML = '<table class="table"><thead><tr><th>' + __('adminDashboard.id') + '</th><th>' + __('adminDashboard.name') + '</th><th>' + __('adminDashboard.category') + '</th><th>' + __('adminDashboard.featured') + '</th><th>' + __('adminDashboard.status') + '</th>' + (isSuperAdmin ? '<th>' + __('adminDashboard.actions') + '</th>' : '') + '</tr></thead><tbody>' +
            products.map(function(p) {
              return '<tr><td>' + p.id + '</td><td>' + p.name + '</td><td>' + (p.category || __('adminDashboard.na')) + '</td><td>' + (p.is_featured ? __('adminDashboard.yes') : __('adminDashboard.no')) + '</td><td><span class="badge ' + (p.is_active ? 'badge-completed' : 'badge-pending') + '">' + (p.is_active ? __('adminDashboard.active') : __('adminDashboard.inactive')) + '</span></td>' +
                (isSuperAdmin ? '<td><button onclick="editProduct(' + p.id + ')" class="btn btn-primary" style="padding:0.4rem 0.8rem;font-size:0.8rem;margin-right:0.4rem;">' + __('adminDashboard.edit') + '</button><button onclick="deleteProduct(' + p.id + ')" class="btn btn-danger" style="padding:0.4rem 0.8rem;font-size:0.8rem;">' + __('adminDashboard.delete') + '</button></td>' : '') + '</tr>';
            }).join('') + '</tbody></table>';
        }
      } catch(e) { console.error('Error loading products:', e); document.getElementById('products-list').innerHTML = '<p style="padding:2rem;text-align:center;color:var(--danger);">' + __('adminDashboard.errorLoadingProducts') + '</p>'; }
    }

    // Inquiries
    async function loadInquiries() {
      try {
        var r = await API.get('/inquiries');
        if (r.success) {
          var inquiries = r.data || [];
          var container = document.getElementById('inquiries-list');
          if (inquiries.length === 0) {
            container.innerHTML = '<p style="padding:2rem;text-align:center;color:var(--text-muted);">' + __('adminDashboard.noInquiries') + '</p>';
            return;
          }
          container.innerHTML = '<table class="table"><thead><tr><th>' + __('adminDashboard.id') + '</th><th>' + __('adminDashboard.name') + '</th><th>' + __('adminDashboard.email') + '</th><th>' + __('adminDashboard.product') + '</th><th>' + __('adminDashboard.status') + '</th><th>' + __('adminDashboard.date') + '</th><th>' + __('adminDashboard.actions') + '</th></tr></thead><tbody>' +
            inquiries.map(function(i) {
              return '<tr><td>' + i.id + '</td><td>' + i.name + '</td><td>' + i.email + '</td><td>' + (i.product_name || __('adminDashboard.general')) + '</td><td><span class="badge badge-' + i.status + '">' + (__('adminDashboard.' + i.status) || i.status) + '</span></td><td>' + new Date(i.created_at).toLocaleDateString() + '</td><td><button onclick="viewInquiry(' + i.id + ')" class="btn btn-primary" style="padding:0.4rem 0.8rem;font-size:0.8rem;margin-right:0.4rem;">' + __('adminDashboard.view') + '</button>' + (isSuperAdmin ? '<button onclick="deleteInquiry(' + i.id + ')" class="btn btn-danger" style="padding:0.4rem 0.8rem;font-size:0.8rem;">' + __('adminDashboard.delete') + '</button>' : '') + '</td></tr>';
            }).join('') + '</tbody></table>';
        }
      } catch(e) { console.error('Error loading inquiries:', e); document.getElementById('inquiries-list').innerHTML = '<p style="padding:2rem;text-align:center;color:var(--danger);">' + __('adminDashboard.errorLoadingInquiries') + '</p>'; }
    }

    // Settings
    async function loadSettings() {
      try {
        var r = await API.get('/settings');
        if (r.success) {
          var s = r.data;
          document.getElementById('settings-site-name').value = s.site_name || '';
          document.getElementById('settings-site-description').value = s.site_description || '';
          document.getElementById('settings-company-intro').value = s.company_intro || '';
          document.getElementById('settings-email').value = s.email || '';
          document.getElementById('settings-phone').value = s.phone || '';
          document.getElementById('settings-address').value = s.address || '';
          document.getElementById('settings-linkedin').value = s.linkedin || '';
          document.getElementById('settings-facebook').value = s.facebook || '';
          document.getElementById('settings-twitter').value = s.twitter || '';
        }
      } catch(e) { showNotification(__('adminDashboard.errorLoadingSettings'), 'error'); }
    }
    window.loadSettings = loadSettings;

    // Product modal
    window.handleImageUpload = async function(event) {
      var file = event.target.files[0];
      if (!file) return;
      var allowedTypes = ['image/jpeg','image/png','image/gif','image/webp'];
      if (!allowedTypes.includes(file.type)) { showNotification(__('adminDashboard.invalidFileType'), 'error'); return; }
      if (file.size > 5*1024*1024) { showNotification(__('adminDashboard.fileTooLarge'), 'error'); return; }
      var uploadStatus = document.getElementById('upload-status');
      uploadStatus.style.display = 'block';
      try {
        var formData = new FormData();
        formData.append('file', file);
        var resp = await fetch('/api/upload/image', { method: 'POST', headers: { 'Authorization': 'Bearer ' + token }, body: formData });
        var result = await resp.json();
        if (result.success) {
          document.getElementById('product-image-url').value = result.data.url;
          document.getElementById('image-preview').innerHTML = '<img src="' + result.data.url + '" alt="Preview">';
          showNotification(__('adminDashboard.imageUploadSuccess'), 'success');
        } else { showNotification(result.error || __('adminDashboard.imageUploadFailed'), 'error'); }
      } catch(e) { showNotification(__('adminDashboard.errorUploadingImage'), 'error'); }
      finally { uploadStatus.style.display = 'none'; }
    };

    window.editProduct = async function(id) {
      try {
        var r = await API.get('/products/' + id);
        if (r.success) {
          var p = r.data;
          document.getElementById('product-id').value = p.id;
          document.getElementById('product-name').value = p.name || '';
          document.getElementById('product-category').value = p.category || '';
          document.getElementById('product-description').value = p.description || '';
          document.getElementById('product-detailed-description').value = p.detailed_description || '';
          document.getElementById('product-specifications').value = p.specifications || '';
          document.getElementById('product-image-url').value = p.image_url || '';
          document.getElementById('product-is-featured').checked = p.is_featured === 1;
          document.getElementById('product-is-active').checked = p.is_active === 1;
          var preview = document.getElementById('image-preview');
          if (p.image_url) { preview.innerHTML = '<img src="' + p.image_url + '" alt="Preview">'; } else { preview.innerHTML = ''; }
          document.getElementById('modal-title').textContent = __('adminDashboard.editProduct');
          document.getElementById('product-modal').classList.add('active');
        }
      } catch(e) { showNotification(__('adminDashboard.errorLoadingProduct'), 'error'); }
    };

    window.closeProductModal = function() {
      document.getElementById('product-modal').classList.remove('active');
      document.getElementById('product-form').reset();
      document.getElementById('product-id').value = '';
      document.getElementById('image-preview').innerHTML = '';
      document.getElementById('image-upload').value = '';
    };

    window.openAddProductModal = function() {
      document.getElementById('product-form').reset();
      document.getElementById('product-id').value = '';
      document.getElementById('product-is-active').checked = true;
      document.getElementById('modal-title').textContent = __('adminDashboard.addNewProduct');
      document.getElementById('product-modal').classList.add('active');
    };

    document.getElementById('product-form').addEventListener('submit', async function(e) {
      e.preventDefault();
      var productId = document.getElementById('product-id').value;
      var formData = {
        name: document.getElementById('product-name').value,
        category: document.getElementById('product-category').value,
        description: document.getElementById('product-description').value,
        detailed_description: document.getElementById('product-detailed-description').value,
        specifications: document.getElementById('product-specifications').value,
        image_url: document.getElementById('product-image-url').value,
        is_featured: document.getElementById('product-is-featured').checked,
        is_active: document.getElementById('product-is-active').checked,
      };
      try {
        var resp;
        if (productId) { resp = await API.put('/products/' + productId, formData); }
        else { resp = await API.post('/products', formData); }
        if (resp.success || resp.data) {
          showNotification(productId ? __('adminDashboard.productUpdated') : __('adminDashboard.productCreated'), 'success');
          closeProductModal(); loadProducts(); loadDashboardStats();
        } else { showNotification(resp.error || __('adminDashboard.failedSaveProduct'), 'error'); }
      } catch(err) { showNotification(__('adminDashboard.errorSavingProduct'), 'error'); }
    });

    document.getElementById('product-modal').addEventListener('click', function(e) { if (e.target === this) closeProductModal(); });
    document.getElementById('add-product-btn').addEventListener('click', openAddProductModal);

    window.deleteProduct = async function(id) {
      if (!confirm(__('adminDashboard.confirmDeleteProduct'))) return;
      try { await API.delete('/products/' + id); showNotification(__('adminDashboard.productDeleted'), 'success'); loadProducts(); }
      catch(e) { showNotification(__('adminDashboard.errorDeletingProduct'), 'error'); }
    };

    window.viewInquiry = async function(id) {
      try {
        var r = await API.get('/inquiries/' + id);
        if (r.success) {
          var i = r.data;
          alert(
            __('adminDashboard.inquiryDetails') + '\\n----------------\\n' +
            __('adminDashboard.inquiryName') + ': ' + i.name + '\\n' +
            __('adminDashboard.inquiryEmail') + ': ' + i.email + '\\n' +
            __('adminDashboard.inquiryCompany') + ': ' + (i.company || __('adminDashboard.na')) + '\\n' +
            __('adminDashboard.inquiryPhone') + ': ' + (i.phone || __('adminDashboard.na')) + '\\n' +
            __('adminDashboard.inquiryCountry') + ': ' + (i.country || __('adminDashboard.na')) + '\\n' +
            __('adminDashboard.inquiryProduct') + ': ' + (i.product_name || __('adminDashboard.generalInquiry')) + '\\n' +
            __('adminDashboard.inquiryMessage') + ': ' + i.message + '\\n' +
            __('adminDashboard.inquiryStatus') + ': ' + i.status + '\\n' +
            __('adminDashboard.inquiryDate') + ': ' + new Date(i.created_at).toLocaleString()
          );
        }
      } catch(e) { showNotification(__('adminDashboard.errorLoadingInquiry'), 'error'); }
    };

    window.deleteInquiry = async function(id) {
      if (!confirm(__('adminDashboard.confirmDeleteInquiry'))) return;
      try { await API.delete('/inquiries/' + id); showNotification(__('adminDashboard.inquiryDeleted'), 'success'); loadInquiries(); loadDashboardStats(); }
      catch(e) { showNotification(__('adminDashboard.errorDeletingInquiry'), 'error'); }
    };

    document.getElementById('settings-form').addEventListener('submit', async function(e) {
      e.preventDefault();
      if (!isSuperAdmin) { showNotification(__('adminDashboard.onlySuperAdmin'), 'error'); return; }
      var formData = {
        site_name: document.getElementById('settings-site-name').value,
        site_description: document.getElementById('settings-site-description').value,
        company_intro: document.getElementById('settings-company-intro').value,
        email: document.getElementById('settings-email').value,
        phone: document.getElementById('settings-phone').value,
        address: document.getElementById('settings-address').value,
        linkedin: document.getElementById('settings-linkedin').value,
        facebook: document.getElementById('settings-facebook').value,
        twitter: document.getElementById('settings-twitter').value,
      };
      try {
        var r = await API.post('/settings', formData);
        if (r.success) { showNotification(__('adminDashboard.settingsSaved'), 'success'); }
        else { showNotification(r.error || __('adminDashboard.settingsSaveFailed'), 'error'); }
      } catch(err) { showNotification(__('adminDashboard.settingsSaveFailed'), 'error'); }
    });

    if (!isSuperAdmin) {
      var addProductBtn = document.getElementById('add-product-btn');
      if (addProductBtn) addProductBtn.style.display = 'none';
      var saveSettingsBtn = document.getElementById('save-settings-btn');
      if (saveSettingsBtn) { saveSettingsBtn.disabled = true; saveSettingsBtn.textContent = __('adminDashboard.saveSettingsSuperAdmin'); saveSettingsBtn.style.opacity = '0.5'; saveSettingsBtn.style.cursor = 'not-allowed'; }
      var settingsForm = document.getElementById('settings-form');
      if (settingsForm) {
        settingsForm.querySelectorAll('input, textarea').forEach(function(input) { input.readOnly = true; input.style.backgroundColor = 'rgba(0,0,0,0.2)'; });
      }
    }

    loadDashboardStats();
  </script>
</body>
</html>`;

  return new Response(html, {
    headers: {
      'Content-Type': 'text/html;charset=UTF-8',
    },
  });
}
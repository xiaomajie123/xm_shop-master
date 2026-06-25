/**
 * HTML Layout Template - XM源码集市
 * Tech/code marketplace theme
 */

import { t, getLanguageMeta, getClientTranslations } from '../utils/i18n';

export function createLayout(title, content, lang = 'zh', additionalScripts = '', metaDescription = '', useTitleSuffix = true) {
  const meta = getLanguageMeta(lang);
  const pageTitle = useTitleSuffix ? `${title} - ${t('common.siteName', lang)}` : title;
  const desc = metaDescription || t('common.siteDescription', lang);
  const clientTranslations = JSON.stringify(getClientTranslations(lang));

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="${desc}">
  <title>${pageTitle}</title>
  <link rel="icon" type="image/png" href="/logo/logo.png">
  <style>
    :root {
      --primary: #3B82F6;
      --primary-dark: #2563EB;
      --primary-light: #60A5FA;
      --primary-hover: #2563EB;
      --accent: #10B981;
      --accent-dark: #059669;
      --accent-light: #34D399;
      --bg-body: #F8FAFC;
      --bg-card: #FFFFFF;
      --bg-card-hover: #F1F5F9;
      --bg-input: #F1F5F9;
      --bg-input-focus: #E2E8F0;
      --text-primary: #1E293B;
      --text-secondary: #64748B;
      --text-muted: #94A3B8;
      --border: #E2E8F0;
      --border-light: #F1F5F9;
      --border-focus: #3B82F6;
      --success: #10B981;
      --warning: #F59E0B;
      --danger: #EF4444;
      --gradient-hero: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 30%, #BFDBFE 60%, #93C5FD 100%);
      --gradient-accent: linear-gradient(135deg, var(--primary) 0%, #8B5CF6 100%);
      --gradient-card: linear-gradient(145deg, var(--bg-card) 0%, #FAFAFA 100%);
      --radius: 0.75rem;
      --radius-sm: 0.5rem;
      --radius-lg: 1rem;
      --radius-xl: 1.5rem;
      --shadow: 0 2px 12px rgba(0,0,0,0.06);
      --shadow-lg: 0 8px 24px rgba(0,0,0,0.1);
      --shadow-xl: 0 12px 40px rgba(0,0,0,0.12);
      --shadow-hover: 0 8px 24px rgba(59,130,246,0.15);
      --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    }

    * { margin: 0; padding: 0; box-sizing: border-box; }

    body {
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif;
      line-height: 1.7;
      color: var(--text-primary);
      background: var(--bg-body);
      overflow-x: hidden;
    }

    /* Top Bar */
    .top-bar {
      background: var(--bg-card);
      border-bottom: 1px solid var(--border);
      font-size: 0.8rem;
      padding: 0.4rem 0;
    }
    .top-bar-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      color: var(--text-muted);
    }
    .top-bar-inner a {
      color: var(--text-secondary);
      text-decoration: none;
      transition: var(--transition);
    }
    .top-bar-inner a:hover { color: var(--primary); }

    /* Navigation */
    .navbar {
      background: var(--bg-card);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 1000;
      box-shadow: var(--shadow);
    }

    .nav-container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0.65rem 2rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      display: flex;
      align-items: center;
      gap: 0.625rem;
      text-decoration: none;
      font-size: 1.25rem;
      font-weight: 700;
      color: var(--text-primary);
      transition: var(--transition);
    }

    .logo:hover {
      opacity: 0.85;
    }

    .logo img {
      height: 34px;
      width: auto;
      border-radius: 8px;
    }

    .logo-text {
      color: var(--primary);
    }

    .nav-menu {
      display: flex;
      list-style: none;
      gap: 0.5rem;
      align-items: center;
    }

    .nav-link {
      text-decoration: none;
      color: var(--text-secondary);
      font-weight: 500;
      padding: 0.5rem 1rem;
      border-radius: var(--radius-sm);
      transition: var(--transition);
      font-size: 0.95rem;
    }

    .nav-link:hover {
      color: var(--primary);
      background: var(--bg-input);
    }

    .nav-link.active {
      color: var(--primary);
      background: rgba(59,130,246,0.1);
    }

    .lang-switch {
      text-decoration: none;
      color: var(--primary);
      font-weight: 600;
      font-size: 0.85rem;
      padding: 0.4rem 0.85rem;
      border: 1px solid var(--border);
      border-radius: 1.5rem;
      transition: var(--transition);
      white-space: nowrap;
      margin-left: 0.5rem;
    }

    .lang-switch:hover {
      background: var(--primary);
      color: white;
      border-color: var(--primary);
    }

    .menu-toggle {
      display: none;
      flex-direction: column;
      cursor: pointer;
      gap: 5px;
    }

    .menu-toggle span {
      width: 25px;
      height: 2.5px;
      background: var(--text-primary);
      border-radius: 2px;
      transition: var(--transition);
    }

    /* Container */
    .container {
      max-width: 1280px;
      margin: 0 auto;
      padding: 2rem;
    }

    /* Hero Section */
    .hero {
      background: var(--gradient-hero);
      position: relative;
      padding: 6rem 2rem 5rem;
      text-align: center;
      overflow: hidden;
    }

    .hero::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background-image:
        radial-gradient(circle, rgba(59,130,246,0.08) 1px, transparent 1px);
      background-size: 40px 40px;
      pointer-events: none;
      opacity: 0.5;
    }

    .hero > * { position: relative; z-index: 1; }

    .hero h1 {
      font-size: clamp(2.2rem, 5.5vw, 3.8rem);
      font-weight: 800;
      line-height: 1.2;
      margin-bottom: 1.5rem;
      white-space: pre-line;
      color: var(--text-primary);
      letter-spacing: -0.02em;
    }

    .hero p {
      font-size: 1.1rem;
      max-width: 720px;
      margin: 0 auto;
      color: var(--text-secondary);
      line-height: 1.8;
    }

    .hero .hero-buttons {
      margin-top: 2.5rem;
      display: flex;
      gap: 1rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    .hero .hero-stats {
      margin-top: 3.5rem;
      display: flex;
      gap: 2rem;
      justify-content: center;
      flex-wrap: wrap;
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.75rem;
      border-radius: 2rem;
      text-decoration: none;
      font-weight: 600;
      font-size: 0.95rem;
      transition: var(--transition);
      border: none;
      cursor: pointer;
      white-space: nowrap;
    }

    .btn-primary {
      background: var(--gradient-accent);
      color: white;
      box-shadow: 0 4px 15px rgba(59,130,246,0.3);
    }

    .btn-primary:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(59,130,246,0.4);
    }

    .btn-outline {
      background: transparent;
      color: var(--text-primary);
      border: 1.5px solid var(--border);
    }

    .btn-outline:hover {
      border-color: var(--primary);
      color: var(--primary);
      background: rgba(59,130,246,0.05);
    }

    .btn-accent {
      background: var(--accent);
      color: white;
      box-shadow: 0 4px 15px rgba(16,185,129,0.3);
    }

    .btn-accent:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 25px rgba(16,185,129,0.4);
    }

    /* Cards */
    .card {
      background: var(--bg-card);
      border-radius: var(--radius-lg);
      border: 1px solid var(--border);
      overflow: hidden;
      transition: var(--transition);
      position: relative;
      display: flex;
      flex-direction: column;
    }

    .card:hover {
      border-color: var(--primary);
      transform: translateY(-6px);
      box-shadow: var(--shadow-hover);
    }

    .card-image-wrapper {
      position: relative;
      overflow: hidden;
      background: var(--bg-input);
    }

    .card-image {
      width: 100%;
      height: 200px;
      object-fit: cover;
      transition: transform 0.5s ease;
    }

    .card:hover .card-image {
      transform: scale(1.05);
    }

    .card-badge {
      position: absolute;
      top: 0.75rem;
      right: 0.75rem;
      padding: 0.3rem 0.7rem;
      border-radius: 1rem;
      font-size: 0.75rem;
      font-weight: 700;
      z-index: 2;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    .card-badge-hot {
      background: rgba(239,68,68,0.9);
      color: #fff;
    }
    .card-badge-new {
      background: rgba(16,185,129,0.9);
      color: #fff;
    }
    .card-badge-featured {
      background: rgba(59,130,246,0.9);
      color: #fff;
    }

    .card-content {
      padding: 1.5rem;
      display: flex;
      flex-direction: column;
      flex: 1;
    }

    .card-meta {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-bottom: 0.75rem;
      flex-wrap: wrap;
    }

    .card-title {
      font-size: 1.1rem;
      font-weight: 700;
      margin-bottom: 0.5rem;
      color: var(--text-primary);
      line-height: 1.4;
    }

    .card-description {
      color: var(--text-secondary);
      font-size: 0.88rem;
      line-height: 1.6;
      margin-bottom: 1rem;
      flex: 1;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-tag {
      display: inline-block;
      padding: 0.2rem 0.65rem;
      border-radius: 1rem;
      font-size: 0.75rem;
      font-weight: 500;
      background: rgba(59,130,246,0.1);
      color: var(--primary);
    }

    .card-tech-tag {
      display: inline-block;
      padding: 0.15rem 0.55rem;
      border-radius: 0.35rem;
      font-size: 0.7rem;
      font-weight: 500;
      background: rgba(16,185,129,0.1);
      color: var(--accent);
      font-family: 'Consolas', 'Monaco', monospace;
    }

    .card-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1rem;
      border-top: 1px solid var(--border);
      margin-top: auto;
    }

    .card-price {
      font-size: 1.15rem;
      font-weight: 700;
      color: var(--primary);
    }

    .card-price-free {
      font-size: 0.95rem;
      font-weight: 700;
      color: var(--accent);
    }

    .card-stats {
      display: flex;
      gap: 0.75rem;
      color: var(--text-muted);
      font-size: 0.78rem;
    }
    .card-stats span {
      display: flex;
      align-items: center;
      gap: 0.25rem;
    }

    /* Grid */
    .grid {
      display: grid;
      gap: 1.5rem;
    }

    .grid-2 {
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    }

    .grid-3 {
      grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    }

    .grid-4 {
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    }

    /* Form */
    .form-group {
      margin-bottom: 1.5rem;
    }

    .form-label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: var(--text-primary);
      font-size: 0.9rem;
    }

    .form-input,
    .form-textarea,
    .form-select {
      width: 100%;
      padding: 0.75rem 1rem;
      background: var(--bg-input);
      border: 1px solid var(--border);
      border-radius: var(--radius-sm);
      color: var(--text-primary);
      font-size: 0.95rem;
      transition: var(--transition);
      font-family: inherit;
    }

    .form-input:focus,
    .form-textarea:focus,
    .form-select:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 3px rgba(59,130,246,0.15);
    }

    .form-input::placeholder,
    .form-textarea::placeholder {
      color: var(--text-muted);
    }

    .form-textarea {
      resize: vertical;
      min-height: 120px;
    }

    .form-select {
      cursor: pointer;
      appearance: none;
      background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' fill='%238B8BA7' viewBox='0 0 16 16'%3E%3Cpath d='M8 11L3 6h10z'/%3E%3C/svg%3E");
      background-repeat: no-repeat;
      background-position: right 1rem center;
      padding-right: 2.5rem;
    }

    .form-select option {
      background: var(--bg-card);
      color: var(--text-primary);
    }

    /* Footer */
    .footer {
      background: var(--bg-card);
      border-top: 1px solid var(--border);
      padding: 4rem 2rem 1.5rem;
      margin-top: 5rem;
    }

    .footer-content {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 2.5rem;
    }

    .footer-section h3 {
      margin-bottom: 1rem;
      color: var(--text-primary);
      font-size: 1rem;
      font-weight: 700;
    }

    .footer-section p {
      color: var(--text-secondary);
      font-size: 0.9rem;
      line-height: 1.7;
    }

    .footer-section ul {
      list-style: none;
    }

    .footer-section ul li {
      margin-bottom: 0.5rem;
    }

    .footer-section a {
      color: var(--text-muted);
      text-decoration: none;
      font-size: 0.9rem;
      transition: var(--transition);
    }

    .footer-section a:hover {
      color: var(--primary-light);
    }

    .footer-bottom {
      text-align: center;
      padding-top: 2rem;
      margin-top: 2.5rem;
      border-top: 1px solid var(--border);
      color: var(--text-muted);
      font-size: 0.85rem;
    }

    .footer-bottom a {
      color: var(--accent);
      text-decoration: none;
      transition: var(--transition);
    }

    .footer-bottom a:hover {
      color: var(--accent-dark);
    }

    /* Section Title */
    .section-title {
      text-align: center;
      font-size: 2rem;
      font-weight: 800;
      margin-bottom: 0.75rem;
      background: var(--gradient-accent);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      letter-spacing: -0.01em;
    }

    .section-subtitle {
      text-align: center;
      color: var(--text-secondary);
      font-size: 1rem;
      max-width: 620px;
      margin: 0 auto 3rem;
      line-height: 1.7;
    }

    /* Feature Icon Card */
    .feature-card {
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      padding: 2rem 1.75rem;
      text-align: center;
      transition: var(--transition);
      position: relative;
      overflow: hidden;
    }

    .feature-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 3px;
      background: var(--gradient-accent);
      opacity: 0;
      transition: var(--transition);
    }

    .feature-card:hover {
      border-color: var(--primary);
      transform: translateY(-3px);
      box-shadow: var(--shadow-lg);
    }

    .feature-card:hover::before {
      opacity: 1;
    }

    .feature-icon {
      width: 56px;
      height: 56px;
      background: var(--gradient-accent);
      border-radius: 1rem;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.5rem;
      margin: 0 auto 1.25rem;
      box-shadow: 0 4px 16px rgba(59,130,246,0.3);
      color: white;
    }

    .feature-card h3 {
      color: var(--text-primary);
      font-size: 1.08rem;
      font-weight: 700;
      margin-bottom: 0.75rem;
    }

    .feature-card p {
      color: var(--text-secondary);
      font-size: 0.88rem;
      line-height: 1.7;
    }

    /* Stat Badge */
    .stat-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.6rem 1.25rem;
      background: var(--bg-card);
      border: 1px solid var(--border);
      border-radius: 2rem;
      font-size: 0.88rem;
      color: var(--text-secondary);
      box-shadow: var(--shadow);
    }

    .stat-badge strong {
      color: var(--primary);
      font-size: 1.1rem;
    }

    /* Loading */
    .spinner {
      width: 40px;
      height: 40px;
      border: 3px solid var(--border);
      border-top: 3px solid var(--primary);
      border-radius: 50%;
      animation: spin 0.8s linear infinite;
      margin: 2rem auto;
    }

    @keyframes spin {
      to { transform: rotate(360deg); }
    }

    /* Notification */
    .notification {
      position: fixed;
      top: 20px;
      right: 20px;
      padding: 1rem 1.5rem;
      border-radius: var(--radius);
      color: white;
      font-weight: 500;
      box-shadow: var(--shadow-lg);
      z-index: 9999;
      animation: slideIn 0.3s ease-out;
    }

    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOut {
      from { transform: translateX(0); opacity: 1; }
      to { transform: translateX(100%); opacity: 0; }
    }

    /* Back to top */
    .back-to-top {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      width: 44px;
      height: 44px;
      background: var(--gradient-accent);
      border: none;
      border-radius: 50%;
      color: var(--bg-dark);
      font-size: 1.2rem;
      cursor: pointer;
      display: none;
      align-items: center;
      justify-content: center;
      box-shadow: var(--shadow);
      transition: var(--transition);
      z-index: 999;
    }

    .back-to-top:hover {
      transform: translateY(-3px);
    }

    .back-to-top.visible {
      display: flex;
    }

    /* Responsive */
    @media (max-width: 768px) {
      .top-bar-inner { flex-direction: column; gap: 0.25rem; padding: 0 1rem; }
      .nav-container { padding: 0.5rem 1rem; }

      .nav-menu {
        position: fixed;
        left: -100%;
        top: 56px;
        flex-direction: column;
        background: rgba(15, 15, 26, 0.98);
        backdrop-filter: blur(20px);
        width: 100%;
        text-align: center;
        transition: 0.3s;
        padding: 1.5rem 0;
        gap: 0.25rem;
        border-bottom: 1px solid var(--border);
      }

      .nav-menu.active { left: 0; }

      .menu-toggle { display: flex; }

      .hero { padding: 3.5rem 1.25rem 3rem; }

      .hero h1 { font-size: 1.75rem; }

      .hero .hero-stats { gap: 1rem; }

      .grid-2, .grid-3, .grid-4 {
        grid-template-columns: 1fr;
      }

      .footer-content {
        grid-template-columns: 1fr;
        gap: 2rem;
      }
    }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: var(--bg-dark); }
    ::-webkit-scrollbar-thumb { background: var(--border-light); border-radius: 4px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--text-muted); }
  </style>
</head>
<body>
  ${createTopBar(lang)}
  ${createNavbar(lang)}

  <main>
    ${content}
  </main>

  ${createFooter(lang)}

  <button class="back-to-top" id="backToTop" title="Back to top">&#8593;</button>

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

    document.addEventListener('DOMContentLoaded', function() {
      // Mobile menu
      var menuToggle = document.querySelector('.menu-toggle');
      var navMenu = document.querySelector('.nav-menu');
      if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', function() {
          navMenu.classList.toggle('active');
        });
        document.addEventListener('click', function(e) {
          if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
          }
        });
      }

      // Fix language switch link to preserve current page path
      var langSwitch = document.getElementById('lang-switch');
      if (langSwitch) {
        var currentPath = window.location.pathname;
        langSwitch.href = currentPath + '?lang=' + (window.__LANG__ === 'zh' ? 'en' : 'zh');
      }

      // Active nav link
      var currentPath = window.location.pathname;
      document.querySelectorAll('.nav-link').forEach(function(link) {
        var linkPath = new URL(link.href, window.location.origin).pathname;
        if (linkPath === currentPath) {
          link.classList.add('active');
        } else if (currentPath.startsWith('/products/') && linkPath === '/products') {
          link.classList.add('active');
        }
      });

      // Back to top
      var backBtn = document.getElementById('backToTop');
      window.addEventListener('scroll', function() {
        if (window.scrollY > 400) {
          backBtn.classList.add('visible');
        } else {
          backBtn.classList.remove('visible');
        }
      });
      backBtn.addEventListener('click', function() {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // API helper
    var API = {
      baseURL: '/api',
      get: function(endpoint) {
        return fetch(this.baseURL + endpoint).then(function(r) { return r.json(); });
      },
      post: function(endpoint, data) {
        return fetch(this.baseURL + endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }).then(function(r) { return r.json(); });
      },
      put: function(endpoint, data) {
        return fetch(this.baseURL + endpoint, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(data),
        }).then(function(r) { return r.json(); });
      },
      delete: function(endpoint) {
        return fetch(this.baseURL + endpoint, { method: 'DELETE' }).then(function(r) { return r.json(); });
      },
    };

    function validateEmail(email) {
      return /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(String(email).toLowerCase());
    }

    function showNotification(message, type) {
      type = type || 'info';
      var bg = type === 'success' ? 'var(--success)' : type === 'error' ? 'var(--danger)' : 'var(--primary)';
      var el = document.createElement('div');
      el.className = 'notification';
      el.textContent = message;
      el.style.background = bg;
      document.body.appendChild(el);
      setTimeout(function() {
        el.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(function() { el.remove(); }, 300);
      }, 3000);
    }

    // Load website settings
    async function loadWebsiteSettings() {
      try {
        var response = await API.get('/settings');
        if (response.success) {
          var s = response.data;
          var logo = document.querySelector('.logo-text');
          if (logo && s.site_name) logo.textContent = s.site_name;
          var aboutP = document.querySelector('.footer-section p');
          if (aboutP && s.site_description) aboutP.textContent = s.site_description;
          var contactItems = document.querySelectorAll('.footer-section:nth-child(3) ul li');
          if (contactItems.length >= 3) {
            if (s.email) contactItems[0].textContent = 'Email: ' + s.email;
            if (s.phone) contactItems[1].textContent = 'Phone: ' + s.phone;
            if (s.address) contactItems[2].textContent = 'Address: ' + s.address;
          }
        }
      } catch (e) { console.error('Error loading settings:', e); }
    }

    loadWebsiteSettings();

    window.API = API;
    window.validateEmail = validateEmail;
    window.showNotification = showNotification;
  </script>
  ${additionalScripts}
</body>
</html>`;
}

function createTopBar(lang) {
  return `
  <div class="top-bar">
    <div class="top-bar-inner">
      <span>&#128231; <a href="mailto:${t('common.defaultEmail', lang)}">${t('common.defaultEmail', lang)}</a></span>
      <span>&#128222; ${t('common.defaultPhone', lang)}</span>
    </div>
  </div>`;
}

function createNavbar(lang) {
  const meta = getLanguageMeta(lang);

  return `
  <nav class="navbar">
    <div class="nav-container">
      <a href="/?lang=${lang}" class="logo">
        <img src="/logo/logo.png" alt="XM Source" onerror="this.style.display='none'">
        <span class="logo-text">${t('nav.brand', lang)}</span>
      </a>
      <div class="menu-toggle">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <ul class="nav-menu">
        <li><a href="/?lang=${lang}" class="nav-link">${t('nav.home', lang)}</a></li>
        <li><a href="/products?lang=${lang}" class="nav-link">${t('nav.products', lang)}</a></li>
        <li><a href="/about?lang=${lang}" class="nav-link">${t('nav.about', lang)}</a></li>
        <li><a href="/contact?lang=${lang}" class="nav-link">${t('nav.contact', lang)}</a></li>
        <li><a href="?lang=${meta.opposite}" class="lang-switch" id="lang-switch" title="${meta.oppositeLabel}">${meta.oppositeLabel}</a></li>
      </ul>
    </div>
  </nav>`;
}

function createFooter(lang) {
  const year = new Date().getFullYear();
  return `
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h3>${t('footer.aboutTitle', lang)}</h3>
        <p>${t('footer.aboutDesc', lang)}</p>
      </div>
      <div class="footer-section">
        <h3>${t('footer.quickLinks', lang)}</h3>
        <ul>
          <li><a href="/?lang=${lang}">${t('nav.home', lang)}</a></li>
          <li><a href="/products?lang=${lang}">${t('nav.products', lang)}</a></li>
          <li><a href="/about?lang=${lang}">${t('nav.about', lang)}</a></li>
          <li><a href="/contact?lang=${lang}">${t('nav.contact', lang)}</a></li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>${t('footer.contactInfo', lang)}</h3>
        <ul>
          <li>Email: ${t('common.defaultEmail', lang)}</li>
          <li>Phone: ${t('common.defaultPhone', lang)}</li>
          <li>Address: ${t('common.defaultAddress', lang)}</li>
        </ul>
      </div>
      <div class="footer-section">
        <h3>${t('footer.followUs', lang)}</h3>
        <ul>
          <li><a href="#" target="_blank">${t('footer.linkedin', lang)}</a></li>
          <li><a href="#" target="_blank">${t('footer.facebook', lang)}</a></li>
          <li><a href="#" target="_blank">${t('footer.twitter', lang)}</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${year} ${t('footer.copyright', lang)} | <a href="/admin">${t('footer.adminLogin', lang)}</a></p>
    </div>
  </footer>`;
}
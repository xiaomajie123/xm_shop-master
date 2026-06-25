/**
 * Page Router - serves frontend HTML pages
 * Detects language from request and passes to page functions
 */

import { detectLanguage } from '../utils/i18n';
import { homePage } from './home';
import { productsPage } from './products';
import { productDetailPage } from './product-detail';
import { aboutPage } from './about';
import { contactPage } from './contact';
import { adminLoginPage } from './admin-login';
import { adminDashboard } from './admin-dashboard';

export async function handlePageRequest(request, env) {
  const url = new URL(request.url);
  const path = url.pathname;
  const lang = detectLanguage(request);
  const urlLang = url.searchParams.get('lang');

  // Helper to add language cookie to response
  function withLangCookie(response, language) {
    response.headers.set(
      'Set-Cookie',
      `lang=${language}; Path=/; Max-Age=2592000; SameSite=Lax`
    );
    return response;
  }

  // Serve static files
  if (path.startsWith('/images/') || path.startsWith('/logo/')) {
    const { handleStaticAssets } = await import('./static');
    return handleStaticAssets(request, env);
  }

  let response;

  // Route to pages - admin pages skip language cookie
  if (path === '/admin' || path === '/admin/login') {
    return adminLoginPage(env, lang);
  }

  if (path === '/admin/dashboard') {
    return adminDashboard(env, lang);
  }

  if (path === '/' || path === '/home') {
    response = await homePage(env, lang);
  } else if (path === '/products') {
    response = await productsPage(env, lang);
  } else if (path.startsWith('/products/')) {
    response = await productDetailPage(request, env, lang);
  } else if (path === '/about') {
    response = await aboutPage(env, lang);
  } else if (path === '/contact') {
    response = await contactPage(env, lang);
  } else {
    return new Response('Page not found', { status: 404 });
  }

  // Set language cookie if URL param was used (to persist across pages)
  if (urlLang && (urlLang === 'en' || urlLang === 'zh')) {
    return withLangCookie(response, urlLang);
  }

  return response;
}
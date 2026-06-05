// ── Micogranja Seshi – SPA Router & App ─────────────────────
import { t, setLang, getLang } from './i18n.js';

const appEl = document.getElementById('app');

// ── Routing ────────────────────────────────────────────────
const routes = [
    { pattern: /^\/$/,                         module: './pages/home.js' },
    { pattern: /^\/about$/,                    module: './pages/about.js' },
    { pattern: /^\/research$/,                 module: './pages/research.js',    action: 'list' },
    { pattern: /^\/research\/projects$/,       module: './pages/research.js',    action: 'projects' },
    { pattern: /^\/research\/projects\/(.+)$/, module: './pages/research.js',    action: 'projectDetail' },
    { pattern: /^\/research\/(.+)$/,           module: './pages/research.js',    action: 'detail' },
    { pattern: /^\/shop$/,                     module: './pages/shop.js',        action: 'list' },
    { pattern: /^\/shop\/(.+)$/,               module: './pages/shop.js',        action: 'detail' },
    { pattern: /^\/cart$/,                      module: './pages/cart.js',        action: 'cart' },
    { pattern: /^\/checkout$/,                  module: './pages/cart.js',        action: 'checkout' },
    { pattern: /^\/orders$/,                    module: './pages/cart.js',        action: 'orders' },
    { pattern: /^\/orders\/(\d+)$/,             module: './pages/cart.js',        action: 'orderDetail' },
    { pattern: /^\/cultivation$/,              module: './pages/cultivation.js', action: 'list' },
    { pattern: /^\/cultivation\/(.+)$/,        module: './pages/cultivation.js', action: 'detail' },
    { pattern: /^\/blog$/,                     module: './pages/blog.js',        action: 'list' },
    { pattern: /^\/blog\/(.+)$/,               module: './pages/blog.js',        action: 'detail' },
    { pattern: /^\/contact$/,                  module: './pages/contact.js' },
    { pattern: /^\/login$/,                    module: './pages/auth.js',        action: 'login' },
    { pattern: /^\/register$/,                 module: './pages/auth.js',        action: 'register' },
    { pattern: /^\/profile$/,                  module: './pages/auth.js',        action: 'profile' },
    { pattern: /^\/admin$/,                    module: './pages/admin.js' },
];

async function navigate() {
    const hash = location.hash.slice(1) || '/';
    let matched = false;

    for (const route of routes) {
        const match = hash.match(route.pattern);
        if (match) {
            matched = true;
            try {
                appEl.innerHTML = '<div class="loading-spinner"><div class="spinner-border text-success" role="status"><span class="visually-hidden">Loading...</span></div></div>';
                const mod = await import(route.module);
                const params = match.slice(1);
                const html = await mod.render(route.action, ...params);
                appEl.innerHTML = html;
                if (mod.init) mod.init(route.action, ...params);
            } catch (err) {
                console.error(err);
                appEl.innerHTML = `<div class="container py-5 text-center"><i class="bi bi-exclamation-triangle display-1 text-warning"></i><p class="mt-3 text-muted">Ocurrió un error, intenta nuevamente.</p></div>`;
            }
            break;
        }
    }
    if (!matched) {
        appEl.innerHTML = `<div class="container py-5 text-center"><h1>404</h1><p class="text-muted">Página no encontrada.</p><a href="#/" class="btn btn-primary">${t('nav.home')}</a></div>`;
    }
    window.scrollTo(0, 0);
}

window.addEventListener('hashchange', navigate);

// ── Auth state ─────────────────────────────────────────────
function getUser() {
    const raw = localStorage.getItem('seshi_user');
    return raw ? JSON.parse(raw) : null;
}

function updateNavAuth() {
    const user = getUser();
    const loginEl = document.getElementById('nav-login');
    const registerEl = document.getElementById('nav-register');
    const userEl = document.getElementById('nav-user');
    const usernameEl = document.getElementById('nav-username');
    const adminLink = document.getElementById('nav-admin-link');

    if (user) {
        loginEl.style.display = 'none';
        registerEl.style.display = 'none';
        userEl.style.display = '';
        usernameEl.textContent = user.first_name || user.username;
        adminLink.style.display = user.role === 'admin' ? '' : 'none';
    } else {
        loginEl.style.display = '';
        registerEl.style.display = '';
        userEl.style.display = 'none';
    }
}

// ── Cart badge ─────────────────────────────────────────────
function updateCartBadge() {
    const cart = JSON.parse(localStorage.getItem('seshi_cart') || '[]');
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badge = document.getElementById('cart-badge');
    badge.textContent = count;
    badge.style.display = count > 0 ? '' : 'none';
}

// ── Toast ──────────────────────────────────────────────────
function showToast(msg, type = 'success') {
    const toastEl = document.getElementById('app-toast');
    const toastBody = document.getElementById('toast-body');
    const toastMsg = document.getElementById('toast-msg');
    toastBody.className = `toast-body d-flex align-items-center toast-${type}`;
    toastMsg.textContent = msg;
    const toast = new bootstrap.Toast(toastEl, { delay: 3500 });
    toast.show();
}

// ── Public API ─────────────────────────────────────────────
window.seshiApp = {
    getUser,
    setAuth(token, user) {
        localStorage.setItem('seshi_token', token);
        localStorage.setItem('seshi_user', JSON.stringify(user));
        updateNavAuth();
    },
    logout() {
        localStorage.removeItem('seshi_token');
        localStorage.removeItem('seshi_user');
        updateNavAuth();
        location.hash = '#/';
    },
    setLang(lang) {
        setLang(lang);
        navigate(); // re-render current page
    },
    showToast,
    updateCartBadge,
    getCart() { return JSON.parse(localStorage.getItem('seshi_cart') || '[]'); },
    setCart(cart) { localStorage.setItem('seshi_cart', JSON.stringify(cart)); updateCartBadge(); },
};

// ── Init ───────────────────────────────────────────────────
setLang(getLang());
updateNavAuth();
updateCartBadge();
navigate();

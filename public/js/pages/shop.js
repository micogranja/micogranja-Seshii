import { t, tf } from '../i18n.js';
import { api } from '../api.js';

function truncate(text, n = 20) { if (!text) return ''; const a = text.split(/\s+/); return a.length > n ? a.slice(0, n).join(' ') + '...' : text; }

export async function render(action, param) {
    if (action === 'detail') return renderDetail(param);
    return renderList();
}

export function init(action) {
    if (action === 'list') {
        document.getElementById('shop-search')?.addEventListener('submit', e => {
            e.preventDefault();
            const q = document.getElementById('shop-q').value;
            location.hash = `#/shop`;
            setTimeout(() => loadProducts(q), 50);
        });
    }
    if (action === 'detail') {
        document.getElementById('btn-add-cart')?.addEventListener('click', () => {
            const id = parseInt(document.getElementById('btn-add-cart').dataset.id);
            const name = document.getElementById('btn-add-cart').dataset.name;
            const price = parseFloat(document.getElementById('btn-add-cart').dataset.price);
            const stock = parseInt(document.getElementById('btn-add-cart').dataset.stock);
            const cart = window.seshiApp.getCart();
            const existing = cart.find(i => i.product_id === id);
            if (existing) {
                if (existing.quantity >= stock) return window.seshiApp.showToast(t('shop.not_available'), 'error');
                existing.quantity++;
            } else {
                cart.push({ product_id: id, name, price, quantity: 1 });
            }
            window.seshiApp.setCart(cart);
            window.seshiApp.showToast(t('cart.added'));
        });
    }
}

async function renderList() {
    const [products, categories] = await Promise.all([
        api.get('/shop/products'),
        api.get('/shop/categories'),
    ]);
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('shop.title')}</h1><p class="lead">${t('shop.sub')}</p></div></div>
    <div class="container py-4"><div class="row">
        <div class="col-lg-3 mb-4">
            <div class="card p-3"><h6 class="fw-bold mb-3">${t('shop.categories')}</h6>
                <a href="#/shop" class="d-block mb-1 text-decoration-none fw-bold">${t('shop.all')}</a>
                ${categories.map(c => `<a href="#/shop" class="d-block mb-1 text-decoration-none shop-cat-link" data-slug="${c.slug}">${tf(c, 'name')}</a>`).join('')}
            </div>
            <div class="card p-3 mt-3"><h6 class="fw-bold mb-3">${t('shop.search')}</h6>
                <form id="shop-search"><input type="text" id="shop-q" class="form-control form-control-sm" placeholder="${t('shop.search.ph')}"></form>
            </div>
        </div>
        <div class="col-lg-9">
        ${products.length ? `<div class="row g-4" id="products-grid">${products.map(productCard).join('')}</div>`
        : `<div class="text-center py-5"><i class="bi bi-shop display-1 text-muted"></i><p class="mt-3 text-muted">${t('shop.empty')}</p></div>`}
        </div>
    </div></div>`;
}

function productCard(p) {
    const avail = p.is_active && p.stock > 0;
    return `<div class="col-md-4"><div class="card h-100">
        ${p.image ? `<img src="${p.image}" class="card-img-top" alt="">` : '<div class="img-placeholder"><i class="bi bi-box-seam"></i></div>'}
        <div class="card-body">
            ${p.category_name ? `<small class="text-muted">${tf(p, 'category_name')}</small>` : ''}
            <h6 class="card-title mt-1">${tf(p, 'name')}</h6>
            <p class="product-price mb-1">$${p.price}</p>
            ${avail ? `<small class="text-success"><i class="bi bi-check-circle me-1"></i>${t('shop.available')}</small>`
                    : `<small class="text-danger"><i class="bi bi-x-circle me-1"></i>${t('shop.sold_out')}</small>`}
        </div>
        <div class="card-footer bg-transparent border-0"><a href="#/shop/${p.slug}" class="btn btn-primary btn-sm w-100">${t('shop.details')}</a></div>
    </div></div>`;
}

async function renderDetail(slug) {
    const p = await api.get(`/shop/products/${slug}`);
    const avail = p.is_active && p.stock > 0;
    return `
    <div class="container py-4">
        <nav aria-label="breadcrumb" class="mb-4"><ol class="breadcrumb">
            <li class="breadcrumb-item"><a href="#/shop">${t('shop.title')}</a></li>
            ${p.category_name ? `<li class="breadcrumb-item">${tf(p, 'category_name')}</li>` : ''}
            <li class="breadcrumb-item active">${tf(p, 'name')}</li>
        </ol></nav>
        <div class="row g-5">
            <div class="col-lg-6">
                ${p.image ? `<img src="${p.image}" class="img-fluid rounded" alt="">` : '<div class="img-placeholder rounded" style="min-height:350px;border-radius:1rem!important"><i class="bi bi-box-seam" style="font-size:4rem"></i></div>'}
            </div>
            <div class="col-lg-6">
                ${p.category_name ? `<span class="badge bg-earth mb-2">${tf(p, 'category_name')}</span>` : ''}
                <h1>${tf(p, 'name')}</h1>
                <p class="product-price fs-2">$${p.price}</p>
                ${avail ? `
                    <p class="text-success"><i class="bi bi-check-circle-fill me-1"></i>${t('shop.in_stock')} (${p.stock} ${t('shop.units')})</p>
                    <button id="btn-add-cart" class="btn btn-primary btn-lg" data-id="${p.id}" data-name="${tf(p,'name')}" data-price="${p.price}" data-stock="${p.stock}">
                        <i class="bi bi-cart-plus me-2"></i>${t('shop.add_cart')}
                    </button>`
                : `<p class="text-danger"><i class="bi bi-x-circle-fill me-1"></i>${t('shop.not_available')}</p>`}
                <hr class="my-4"><h5>${t('shop.description')}</h5>
                <div>${tf(p, 'description').replace(/\n/g, '<br>')}</div>
            </div>
        </div>
    </div>`;
}

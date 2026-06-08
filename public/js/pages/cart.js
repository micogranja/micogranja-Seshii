import { t, tf } from '../i18n.js';
import { api } from '../api.js';

function fmtDate(d) { return d ? new Date(d).toLocaleDateString() : ''; }

export async function render(action, param) {
    if (action === 'checkout') return renderCheckout();
    if (action === 'orders') return renderOrders();
    if (action === 'orderDetail') return renderOrderDetail(param);
    return renderCart();
}

export function init(action) {
    if (action === 'cart') {
        document.querySelectorAll('.btn-remove-cart').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = parseInt(btn.dataset.id);
                const cart = window.seshiApp.getCart().filter(i => i.product_id !== id);
                window.seshiApp.setCart(cart);
                window.seshiApp.showToast(t('cart.removed'));
                const app = document.getElementById('app');
                if (app) {
                    app.innerHTML = renderCart();
                    init('cart');
                }
            });
        });
    }
    if (action === 'checkout') {
        document.getElementById('checkout-form')?.addEventListener('submit', async e => {
            e.preventDefault();
            const address = document.getElementById('co-address').value.trim();
            const notes = document.getElementById('co-notes').value.trim();
            if (!address) return window.seshiApp.showToast(t('checkout.verify'), 'error');
            const cart = window.seshiApp.getCart();
            if (!cart.length) return;
            try {
                const order = await api.post('/shop/orders', {
                    address, notes,
                    items: cart.map(i => ({ product_id: i.product_id, quantity: i.quantity }))
                });
                window.seshiApp.setCart([]);
                window.seshiApp.showToast(t('checkout.success'));
                location.hash = `#/orders/${order.id}`;
            } catch (err) {
                window.seshiApp.showToast(err.message, 'error');
            }
        });
    }
}

function renderCart() {
    const cart = window.seshiApp.getCart();
    if (!cart.length) {
        return `<div class="page-header text-center"><div class="container"><h1><i class="bi bi-cart3 me-2"></i>${t('cart.title')}</h1></div></div>
        <div class="container py-4"><div class="text-center py-5"><i class="bi bi-cart-x display-1 text-muted"></i><p class="mt-3 text-muted">${t('cart.empty')}</p>
        <a href="#/shop" class="btn btn-primary mt-2">${t('cart.go_shop')}</a></div></div>`;
    }
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    return `
    <div class="page-header text-center"><div class="container"><h1><i class="bi bi-cart3 me-2"></i>${t('cart.title')}</h1></div></div>
    <div class="container py-4"><div class="card"><div class="table-responsive"><table class="table table-hover mb-0">
        <thead class="table-light"><tr><th>${t('cart.product')}</th><th class="text-center">${t('cart.qty')}</th><th class="text-end">${t('cart.price')}</th><th class="text-end">${t('cart.subtotal')}</th><th></th></tr></thead>
        <tbody>${cart.map(i => `<tr>
            <td class="align-middle"><strong>${i.name}</strong></td>
            <td class="text-center align-middle">${i.quantity}</td>
            <td class="text-end align-middle">$${i.price}</td>
            <td class="text-end align-middle fw-bold">$${(i.price * i.quantity).toFixed(2)}</td>
            <td class="text-end align-middle"><button class="btn btn-outline-danger btn-sm btn-remove-cart" data-id="${i.product_id}"><i class="bi bi-trash"></i></button></td>
        </tr>`).join('')}</tbody>
        <tfoot><tr class="table-light"><td colspan="3" class="text-end fw-bold">${t('cart.total')}:</td><td class="text-end fw-bold fs-5">$${total.toFixed(2)}</td><td></td></tr></tfoot>
    </table></div></div>
    <div class="d-flex justify-content-between mt-4">
        <a href="#/shop" class="btn btn-outline-primary"><i class="bi bi-arrow-left me-1"></i>${t('cart.continue')}</a>
        <a href="#/checkout" class="btn btn-primary btn-lg">${t('cart.checkout')} <i class="bi bi-arrow-right ms-1"></i></a>
    </div></div>`;
}

function renderCheckout() {
    const user = window.seshiApp.getUser();
    if (!user) { location.hash = '#/login'; return '<div></div>'; }
    const cart = window.seshiApp.getCart();
    if (!cart.length) { location.hash = '#/shop'; return '<div></div>'; }
    const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('checkout.title')}</h1></div></div>
    <div class="container py-4"><div class="row g-4">
        <div class="col-lg-7"><div class="card p-4"><h5 class="mb-3">${t('checkout.shipping')}</h5>
            <form id="checkout-form">
                <div class="mb-3"><label class="form-label" for="co-address">${t('checkout.address')} *</label><textarea name="address" id="co-address" class="form-control" rows="3" required></textarea></div>
                <div class="mb-3"><label class="form-label" for="co-notes">${t('checkout.notes')}</label><textarea name="notes" id="co-notes" class="form-control" rows="2"></textarea></div>
                <button type="submit" class="btn btn-primary btn-lg w-100"><i class="bi bi-check-circle me-2"></i>${t('checkout.confirm')}</button>
            </form>
        </div></div>
        <div class="col-lg-5"><div class="card p-4"><h5 class="mb-3">${t('checkout.summary')}</h5>
            ${cart.map(i => `<div class="d-flex justify-content-between mb-2"><span>${i.name} x${i.quantity}</span><span>$${(i.price * i.quantity).toFixed(2)}</span></div>`).join('')}
            <hr><div class="d-flex justify-content-between fw-bold fs-5"><span>${t('cart.total')}</span><span>$${total.toFixed(2)}</span></div>
        </div></div>
    </div></div>`;
}

async function renderOrders() {
    const user = window.seshiApp.getUser();
    if (!user) { location.hash = '#/login'; return '<div></div>'; }
    const orders = await api.get('/shop/orders');
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('orders.title')}</h1></div></div>
    <div class="container py-4">
    ${orders.length ? `<div class="card"><div class="table-responsive"><table class="table table-hover mb-0">
        <thead class="table-light"><tr><th>${t('orders.order')}</th><th>${t('orders.date')}</th><th>${t('orders.status')}</th><th class="text-end">${t('cart.total')}</th><th></th></tr></thead>
        <tbody>${orders.map(o => `<tr>
            <td>#${o.id}</td><td>${fmtDate(o.created_at)}</td>
            <td><span class="badge bg-green">${t('status.' + o.status)}</span></td>
            <td class="text-end fw-bold">$${o.total}</td>
            <td class="text-end"><a href="#/orders/${o.id}" class="btn btn-outline-primary btn-sm">${t('orders.view')}</a></td>
        </tr>`).join('')}</tbody>
    </table></div></div>`
    : `<div class="text-center py-5"><i class="bi bi-bag-x display-1 text-muted"></i><p class="mt-3 text-muted">${t('orders.empty')}</p><a href="#/shop" class="btn btn-primary">${t('cart.go_shop')}</a></div>`}
    </div>`;
}

async function renderOrderDetail(id) {
    const user = window.seshiApp.getUser();
    if (!user) { location.hash = '#/login'; return '<div></div>'; }
    const o = await api.get(`/shop/orders/${id}`);
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('orders.order')} #${o.id}</h1></div></div>
    <div class="container py-4"><div class="row g-4">
        <div class="col-lg-8"><div class="card p-4"><h5>${t('orders.products')}</h5><div class="table-responsive"><table class="table">
            <thead><tr><th>${t('cart.product')}</th><th class="text-center">${t('cart.qty')}</th><th class="text-end">${t('cart.price')}</th><th class="text-end">${t('cart.subtotal')}</th></tr></thead>
            <tbody>${(o.items || []).map(i => `<tr><td>${tf(i, 'name')}</td><td class="text-center">${i.quantity}</td><td class="text-end">$${i.price}</td><td class="text-end">$${(i.price * i.quantity).toFixed(2)}</td></tr>`).join('')}</tbody>
            <tfoot><tr><td colspan="3" class="text-end fw-bold">${t('cart.total')}:</td><td class="text-end fw-bold fs-5">$${o.total}</td></tr></tfoot>
        </table></div></div></div>
        <div class="col-lg-4"><div class="card p-4">
            <h6>${t('orders.status')}</h6><span class="badge bg-green mb-3">${t('status.' + o.status)}</span>
            <h6>${t('orders.date')}</h6><p>${fmtDate(o.created_at)}</p>
            <h6>${t('orders.address')}</h6><p>${o.address}</p>
            ${o.notes ? `<h6>${t('orders.notes')}</h6><p>${o.notes}</p>` : ''}
        </div></div>
    </div></div>`;
}

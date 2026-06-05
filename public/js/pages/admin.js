import { t, tf } from '../i18n.js';
import { api } from '../api.js';

export async function render() {
    const user = window.seshiApp.getUser();
    if (!user || user.role !== 'admin') { location.hash = '#/'; return '<div></div>'; }

    return `
    <div class="page-header text-center"><div class="container"><h1><i class="bi bi-gear me-2"></i>${t('admin.title')}</h1></div></div>
    <div class="container py-4"><div class="row g-4">
        <div class="col-md-4"><div class="card p-4 text-center"><i class="bi bi-box-seam display-4 text-primary"></i><h5 class="mt-3">${t('admin.products')}</h5><p class="text-muted">${t('admin.manage_products')}</p>
            <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modal-product">${t('admin.add')}</button></div></div>
        <div class="col-md-4"><div class="card p-4 text-center"><i class="bi bi-journal-richtext display-4 text-primary"></i><h5 class="mt-3">${t('admin.articles')}</h5><p class="text-muted">${t('admin.manage_articles')}</p>
            <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modal-article">${t('admin.add')}</button></div></div>
        <div class="col-md-4"><div class="card p-4 text-center"><i class="bi bi-tree display-4 text-primary"></i><h5 class="mt-3">${t('admin.guides')}</h5><p class="text-muted">${t('admin.manage_guides')}</p>
            <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modal-guide">${t('admin.add')}</button></div></div>
        <div class="col-md-4"><div class="card p-4 text-center"><i class="bi bi-flask display-4 text-primary"></i><h5 class="mt-3">${t('admin.studies')}</h5><p class="text-muted">${t('admin.manage_studies')}</p>
            <button class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#modal-study">${t('admin.add')}</button></div></div>
        <div class="col-md-4"><div class="card p-4 text-center"><i class="bi bi-folder display-4 text-primary"></i><h5 class="mt-3">${t('admin.categories')}</h5><p class="text-muted">${t('admin.manage_categories')}</p></div></div>
        <div class="col-md-4"><div class="card p-4 text-center"><i class="bi bi-envelope display-4 text-primary"></i><h5 class="mt-3">${t('admin.messages')}</h5><p class="text-muted">${t('admin.view_messages')}</p></div></div>
    </div></div>

    <!-- Product Modal -->
    <div class="modal fade" id="modal-product"><div class="modal-dialog"><div class="modal-content"><div class="modal-header"><h5 class="modal-title">${t('admin.new_product')}</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
        <div class="modal-body"><form id="form-product">
            <div class="mb-3"><label class="form-label">Nombre</label><input type="text" id="np-name" class="form-control" required></div>
            <div class="mb-3"><label class="form-label">Slug</label><input type="text" id="np-slug" class="form-control" required></div>
            <div class="mb-3"><label class="form-label">Precio</label><input type="number" id="np-price" class="form-control" step="0.01" required></div>
            <div class="mb-3"><label class="form-label">Stock</label><input type="number" id="np-stock" class="form-control" required></div>
            <div class="mb-3"><label class="form-label">Descripción</label><textarea id="np-desc" class="form-control" rows="3"></textarea></div>
            <button type="submit" class="btn btn-primary w-100">${t('admin.save')}</button>
        </form></div></div></div></div>

    <!-- Article Modal -->
    <div class="modal fade" id="modal-article"><div class="modal-dialog"><div class="modal-content"><div class="modal-header"><h5 class="modal-title">${t('admin.new_article')}</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
        <div class="modal-body"><form id="form-article">
            <div class="mb-3"><label class="form-label">Título</label><input type="text" id="na-title" class="form-control" required></div>
            <div class="mb-3"><label class="form-label">Slug</label><input type="text" id="na-slug" class="form-control" required></div>
            <div class="mb-3"><label class="form-label">Extracto</label><textarea id="na-excerpt" class="form-control" rows="2"></textarea></div>
            <div class="mb-3"><label class="form-label">Contenido</label><textarea id="na-content" class="form-control" rows="5" required></textarea></div>
            <button type="submit" class="btn btn-primary w-100">${t('admin.save')}</button>
        </form></div></div></div></div>
    `;
}

export function init() {
    document.getElementById('form-product')?.addEventListener('submit', async e => {
        e.preventDefault();
        try {
            await api.post('/shop/products', {
                name: document.getElementById('np-name').value,
                slug: document.getElementById('np-slug').value,
                price: parseFloat(document.getElementById('np-price').value),
                stock: parseInt(document.getElementById('np-stock').value),
                description: document.getElementById('np-desc').value,
            });
            window.seshiApp.showToast(t('admin.product_created'));
            bootstrap.Modal.getInstance(document.getElementById('modal-product'))?.hide();
        } catch (err) {
            window.seshiApp.showToast(err.message, 'error');
        }
    });

    document.getElementById('form-article')?.addEventListener('submit', async e => {
        e.preventDefault();
        try {
            await api.post('/blog/articles', {
                title: document.getElementById('na-title').value,
                slug: document.getElementById('na-slug').value,
                excerpt: document.getElementById('na-excerpt').value,
                content: document.getElementById('na-content').value,
            });
            window.seshiApp.showToast(t('admin.article_created'));
            bootstrap.Modal.getInstance(document.getElementById('modal-article'))?.hide();
        } catch (err) {
            window.seshiApp.showToast(err.message, 'error');
        }
    });
}

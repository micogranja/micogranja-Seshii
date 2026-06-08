import { t, tf } from '../i18n.js';
import { api } from '../api.js';

export async function render() {
    const user = window.seshiApp.getUser();
    if (!user || user.role !== 'admin') { location.hash = '#/'; return '<div></div>'; }

    let carouselImages = [];
    try { carouselImages = await api.get('/carousel'); } catch(e) {}

    let users = [];
    try { users = await api.get('/auth/users'); } catch(e) {}

    return `
    <div class="page-header text-center"><div class="container"><h1><i class="bi bi-gear me-2"></i>${t('admin.title')}</h1></div></div>
    <div class="container py-4">

    <!-- Carousel Management -->
    <div class="card p-4 mb-4">
        <h5 class="mb-3"><i class="bi bi-images me-2 text-primary"></i>Imágenes del Carrusel</h5>
        <p class="text-muted small">Sube, elimina o reemplaza las imágenes que aparecen en la página principal detrás del logo.</p>
        <div class="row g-3 mb-3" id="carousel-grid">
            ${carouselImages.map(img => `
            <div class="col-md-3 col-6">
                <div class="card h-100">
                    <img src="${img.url}" class="card-img-top" style="height:120px; object-fit:cover;">
                    <div class="card-body p-2 text-center">
                        <small class="text-muted d-block text-truncate">${img.name}</small>
                        <button class="btn btn-outline-danger btn-sm mt-1 btn-del-carousel" data-name="${img.name}"><i class="bi bi-trash"></i></button>
                    </div>
                </div>
            </div>`).join('')}
        </div>
        <form id="form-carousel" class="d-flex gap-2 align-items-center">
            <input type="file" id="carousel-file" class="form-control form-control-sm" accept="image/*" required>
            <button type="submit" class="btn btn-primary btn-sm text-nowrap"><i class="bi bi-upload me-1"></i>Subir imagen</button>
        </form>
    </div>

    <!-- Users Management -->
    <div class="card p-4 mb-4">
        <h5 class="mb-3"><i class="bi bi-people me-2 text-primary"></i>Gestión de Usuarios</h5>
        <p class="text-muted small">Consulta y elimina cuentas de usuario registradas.</p>
        <div class="table-responsive">
            <table class="table table-hover align-middle">
                <thead>
                    <tr><th>ID</th><th>Usuario</th><th>Email</th><th>Nombre</th><th>Rol</th><th>Registro</th><th></th></tr>
                </thead>
                <tbody>
                    ${users.map(u => `
                    <tr>
                        <td>${u.id}</td>
                        <td><strong>${u.username}</strong></td>
                        <td>${u.email || ''}</td>
                        <td>${[u.first_name, u.last_name].filter(Boolean).join(' ') || '-'}</td>
                        <td><span class="badge ${u.role === 'admin' ? 'bg-danger' : u.role === 'researcher' ? 'bg-info' : 'bg-secondary'}">${u.role}</span></td>
                        <td><small>${u.created_at ? new Date(u.created_at).toLocaleDateString() : '-'}</small></td>
                        <td>${u.role !== 'admin' ? `<button class="btn btn-outline-danger btn-sm btn-del-user" data-id="${u.id}" data-name="${u.username}"><i class="bi bi-trash"></i></button>` : ''}</td>
                    </tr>`).join('')}
                </tbody>
            </table>
        </div>
    </div>

    <div class="row g-4">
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

    // Carousel: upload
    document.getElementById('form-carousel')?.addEventListener('submit', async e => {
        e.preventDefault();
        const fileInput = document.getElementById('carousel-file');
        if (!fileInput.files.length) return;
        try {
            const form = new FormData();
            form.append('image', fileInput.files[0]);
            await api.upload('/carousel', form);
            window.seshiApp.showToast('Imagen subida correctamente.');
            location.hash = '#/admin'; // reload
            setTimeout(() => location.reload(), 300);
        } catch (err) {
            window.seshiApp.showToast(err.message, 'error');
        }
    });

    // Carousel: delete
    document.querySelectorAll('.btn-del-carousel').forEach(btn => {
        btn.addEventListener('click', async () => {
            const name = btn.dataset.name;
            if (!confirm(`¿Eliminar ${name}?`)) return;
            try {
                const token = localStorage.getItem('seshi_token');
                const res = await fetch(`/api/carousel/${name}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!res.ok) throw new Error('Error al eliminar');
                window.seshiApp.showToast('Imagen eliminada.');
                location.hash = '#/admin';
                setTimeout(() => location.reload(), 300);
            } catch (err) {
                window.seshiApp.showToast(err.message, 'error');
            }
        });
    });

    // Users: delete
    document.querySelectorAll('.btn-del-user').forEach(btn => {
        btn.addEventListener('click', async () => {
            const id = btn.dataset.id;
            const name = btn.dataset.name;
            if (!confirm(`¿Eliminar al usuario "${name}"? Esta acción no se puede deshacer.`)) return;
            try {
                const token = localStorage.getItem('seshi_token');
                const res = await fetch(`/api/auth/users/${id}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                const data = await res.json();
                if (!res.ok) throw new Error(data.error || 'Error al eliminar');
                window.seshiApp.showToast(data.message);
                btn.closest('tr').remove();
            } catch (err) {
                window.seshiApp.showToast(err.message, 'error');
            }
        });
    });
}

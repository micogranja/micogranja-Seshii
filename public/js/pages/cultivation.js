import { t, tf } from '../i18n.js';
import { api } from '../api.js';

function truncate(text, n = 20) { if (!text) return ''; const a = text.split(/\s+/); return a.length > n ? a.slice(0, n).join(' ') + '...' : text; }
function fmtDate(d) { return d ? new Date(d).toLocaleDateString() : ''; }

export async function render(action, param) {
    if (action === 'detail') return renderDetail(param);
    return renderList();
}

async function renderList() {
    const [guides, methods] = await Promise.all([
        api.get('/cultivation/guides'),
        api.get('/cultivation/methods'),
    ]);
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('cultivation.title')}</h1><p class="lead">${t('cultivation.sub')}</p></div></div>
    <div class="container py-4">
        <div class="row mb-4"><div class="col-md-8">
            <div class="d-flex flex-wrap gap-2">
                <a href="#/cultivation" class="btn btn-outline-primary btn-sm">${t('shop.all')}</a>
                ${methods.map(m => `<a href="#/cultivation" class="btn btn-outline-primary btn-sm">${tf(m, 'name')}</a>`).join('')}
            </div>
        </div><div class="col-md-4 text-end">
            <div class="btn-group btn-group-sm">
                <a href="#/cultivation" class="btn btn-outline-success">${t('cultivation.beginner')}</a>
                <a href="#/cultivation" class="btn btn-outline-warning">${t('cultivation.intermediate')}</a>
                <a href="#/cultivation" class="btn btn-outline-danger">${t('cultivation.advanced')}</a>
            </div>
        </div></div>
    ${guides.length ? `<div class="row g-4">${guides.map(g => `
        <div class="col-md-4"><div class="card h-100">
            ${g.image ? `<img src="${g.image}" class="card-img-top" alt="">` : '<div class="img-placeholder"><i class="bi bi-tree"></i></div>'}
            <div class="card-body">
                <div class="d-flex justify-content-between mb-2">
                    ${g.method_name ? `<span class="badge bg-earth">${tf(g, 'method_name')}</span>` : '<span></span>'}
                    <span class="badge difficulty-${g.difficulty}">${t('cultivation.' + g.difficulty)}</span>
                </div>
                <h5 class="card-title">${tf(g, 'title')}</h5>
                <p class="card-text text-muted small">${truncate(tf(g, 'summary'))}</p>
                <small class="text-muted"><i class="bi bi-person me-1"></i>${g.author_name}</small>
            </div>
            <div class="card-footer bg-transparent border-0"><a href="#/cultivation/${g.slug}" class="btn btn-primary btn-sm w-100">${t('cultivation.read')}</a></div>
        </div></div>`).join('')}</div>`
    : `<div class="text-center py-5"><i class="bi bi-tree display-1 text-muted"></i><p class="mt-3 text-muted">${t('cultivation.empty')}</p></div>`}
    </div>`;
}

async function renderDetail(slug) {
    const g = await api.get(`/cultivation/guides/${slug}`);
    return `
    <div class="page-header"><div class="container">
        <nav aria-label="breadcrumb"><ol class="breadcrumb mb-2"><li class="breadcrumb-item"><a href="#/cultivation" class="text-light">${t('cultivation.title')}</a></li><li class="breadcrumb-item active text-light">${truncate(tf(g,'title'),5)}</li></ol></nav>
        <h1>${tf(g, 'title')}</h1>
        <div class="mt-2">${g.method_name ? `<span class="badge bg-earth me-2">${tf(g, 'method_name')}</span>` : ''}<span class="badge difficulty-${g.difficulty}">${t('cultivation.' + g.difficulty)}</span></div>
    </div></div>
    <div class="container py-4"><div class="row"><div class="col-lg-8">
        ${g.image ? `<img src="${g.image}" class="img-fluid rounded mb-4" alt="">` : ''}
        <div class="card p-4 mb-4"><h4 class="text-primary">${t('cultivation.summary')}</h4><p class="lead">${tf(g, 'summary')}</p></div>
        <div class="card p-4">${tf(g, 'content').replace(/\n/g, '<br>')}</div>
    </div><div class="col-lg-4">
        <div class="card p-3 mb-3"><h6 class="text-primary"><i class="bi bi-person me-2"></i>${t('cultivation.author')}</h6><p class="mb-0">${g.author_name}</p></div>
        <div class="card p-3"><h6 class="text-primary"><i class="bi bi-calendar me-2"></i>${t('cultivation.published')}</h6><p class="mb-0">${fmtDate(g.created_at)}</p></div>
    </div></div></div>`;
}

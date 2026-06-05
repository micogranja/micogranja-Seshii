import { t, tf } from '../i18n.js';
import { api } from '../api.js';

function truncate(text, n = 25) { if (!text) return ''; const a = text.split(/\s+/); return a.length > n ? a.slice(0, n).join(' ') + '...' : text; }
function fmtDate(d) { return d ? new Date(d).toLocaleDateString() : ''; }

export async function render(action, param) {
    if (action === 'detail') return renderDetail(param);
    return renderList();
}

export function init(action) {
    if (action === 'list') {
        document.getElementById('blog-search')?.addEventListener('submit', e => {
            e.preventDefault();
            // Simplified: reload with search
            location.hash = '#/blog';
        });
    }
}

async function renderList() {
    const [articles, categories, tags] = await Promise.all([
        api.get('/blog/articles'),
        api.get('/blog/categories'),
        api.get('/blog/tags'),
    ]);
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('blog.title')}</h1><p class="lead">${t('blog.sub')}</p></div></div>
    <div class="container py-4"><div class="row">
        <div class="col-lg-3 mb-4">
            <div class="card p-3 mb-3"><h6 class="fw-bold mb-3">${t('shop.search')}</h6>
                <form id="blog-search"><input type="text" class="form-control form-control-sm" placeholder="${t('blog.search.ph')}"></form>
            </div>
            <div class="card p-3 mb-3"><h6 class="fw-bold mb-3">${t('blog.categories')}</h6>
                ${categories.map(c => `<a href="#/blog" class="d-block mb-1 text-decoration-none">${tf(c, 'name')}</a>`).join('')}
            </div>
            <div class="card p-3"><h6 class="fw-bold mb-3">${t('blog.tags')}</h6>
                <div class="d-flex flex-wrap gap-1">${tags.map(tg => `<a href="#/blog" class="badge bg-green text-decoration-none">${tf(tg, 'name')}</a>`).join('')}</div>
            </div>
        </div>
        <div class="col-lg-9">
        ${articles.length ? `<div class="row g-4">${articles.map(a => `
            <div class="col-md-6"><div class="card h-100">
                ${a.image ? `<img src="${a.image}" class="card-img-top" alt="">` : '<div class="img-placeholder"><i class="bi bi-file-earmark-text"></i></div>'}
                <div class="card-body">
                    ${a.category_name ? `<span class="badge bg-earth mb-2">${tf(a, 'category_name')}</span>` : ''}
                    <h5 class="card-title">${tf(a, 'title')}</h5>
                    <p class="card-text text-muted small">${truncate(tf(a, 'excerpt'))}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <small class="text-muted"><i class="bi bi-person me-1"></i>${a.author_name}</small>
                        <small class="text-muted">${fmtDate(a.created_at)}</small>
                    </div>
                </div>
                <div class="card-footer bg-transparent border-0"><a href="#/blog/${a.slug}" class="btn btn-outline-primary btn-sm w-100">${t('blog.read_more')}</a></div>
            </div></div>`).join('')}</div>`
        : `<div class="text-center py-5"><i class="bi bi-journal-x display-1 text-muted"></i><p class="mt-3 text-muted">${t('blog.empty')}</p></div>`}
        </div>
    </div></div>`;
}

async function renderDetail(slug) {
    const a = await api.get(`/blog/articles/${slug}`);
    return `
    <div class="page-header"><div class="container">
        <nav aria-label="breadcrumb"><ol class="breadcrumb mb-2"><li class="breadcrumb-item"><a href="#/blog" class="text-light">${t('blog.title')}</a></li><li class="breadcrumb-item active text-light">${truncate(tf(a,'title'),5)}</li></ol></nav>
        <h1>${tf(a, 'title')}</h1>
        <p class="mb-0"><i class="bi bi-person me-1"></i>${a.author_name} <span class="mx-2">|</span> <i class="bi bi-calendar me-1"></i>${fmtDate(a.created_at)}
        ${a.category_name ? ` <span class="mx-2">|</span> <span class="badge bg-earth">${tf(a, 'category_name')}</span>` : ''}</p>
    </div></div>
    <div class="container py-4"><div class="row"><div class="col-lg-8">
        ${a.image ? `<img src="${a.image}" class="img-fluid rounded mb-4" alt="">` : ''}
        <div class="card p-4 mb-4"><p class="lead">${tf(a, 'excerpt')}</p></div>
        <div class="card p-4">${tf(a, 'content').replace(/\n/g, '<br>')}</div>
        ${a.tags && a.tags.length ? `<div class="mt-4"><i class="bi bi-tags me-1 text-muted"></i>${a.tags.map(tg => `<a href="#/blog" class="badge bg-green text-decoration-none me-1">${tf(tg, 'name')}</a>`).join('')}</div>` : ''}
    </div><div class="col-lg-4">
        ${a.related && a.related.length ? `<div class="card p-3"><h6 class="text-primary mb-3">${t('blog.related')}</h6>
            ${a.related.map(r => `<div class="mb-3"><a href="#/blog/${r.slug}" class="text-decoration-none"><strong>${tf(r, 'title')}</strong></a><p class="text-muted small mb-0">${truncate(tf(r, 'excerpt'), 15)}</p></div>`).join('')}
        </div>` : ''}
    </div></div></div>`;
}

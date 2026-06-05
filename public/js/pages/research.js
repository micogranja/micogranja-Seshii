import { t, tf } from '../i18n.js';
import { api } from '../api.js';

function truncate(text, n = 25) { if (!text) return ''; const a = text.split(/\s+/); return a.length > n ? a.slice(0, n).join(' ') + '...' : text; }
function fmtDate(d) { if (!d) return ''; return new Date(d).toLocaleDateString(); }

export async function render(action, param) {
    if (action === 'detail') return renderStudyDetail(param);
    if (action === 'projects') return renderProjectList();
    if (action === 'projectDetail') return renderProjectDetail(param);
    return renderStudyList();
}

async function renderStudyList() {
    const studies = await api.get('/research/studies');
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('research.title')}</h1><p class="lead">${t('research.sub')}</p>
    <a href="#/research/projects" class="btn btn-outline-light btn-sm mt-2"><i class="bi bi-folder me-1"></i>${t('research.projects')}</a></div></div>
    <div class="container py-4">
    ${studies.length ? `<div class="row g-4">${studies.map(s => `
        <div class="col-md-4"><div class="card h-100">
            ${s.image ? `<img src="${s.image}" class="card-img-top" alt="">` : '<div class="img-placeholder"><i class="bi bi-journal-richtext"></i></div>'}
            <div class="card-body"><small class="text-muted"><i class="bi bi-person me-1"></i>${s.author_name}</small>
            <h5 class="card-title mt-2">${tf(s, 'title')}</h5><p class="card-text text-muted small">${truncate(tf(s, 'abstract'))}</p>
            ${s.project_title ? `<span class="badge bg-earth">${s.project_title}</span>` : ''}</div>
            <div class="card-footer bg-transparent border-0"><a href="#/research/${s.slug}" class="btn btn-primary btn-sm w-100">${t('read.study')}</a></div>
        </div></div>`).join('')}</div>`
    : `<div class="text-center py-5"><i class="bi bi-journal-x display-1 text-muted"></i><p class="mt-3 text-muted">${t('research.empty')}</p></div>`}
    </div>`;
}

async function renderStudyDetail(slug) {
    const s = await api.get(`/research/studies/${slug}`);
    return `
    <div class="page-header"><div class="container">
        <nav aria-label="breadcrumb"><ol class="breadcrumb mb-2"><li class="breadcrumb-item"><a href="#/research" class="text-light">${t('research.title')}</a></li><li class="breadcrumb-item active text-light">${truncate(tf(s,'title'),5)}</li></ol></nav>
        <h1>${tf(s, 'title')}</h1>
        <p class="mb-0"><i class="bi bi-person me-1"></i>${s.author_name} <span class="mx-2">|</span> <i class="bi bi-calendar me-1"></i>${fmtDate(s.created_at)}</p>
    </div></div>
    <div class="container py-4"><div class="row"><div class="col-lg-8">
        ${s.image ? `<img src="${s.image}" class="img-fluid rounded mb-4" alt="">` : ''}
        <div class="card p-4 mb-4"><h4 class="text-primary">${t('research.abstract')}</h4><p class="lead">${tf(s, 'abstract')}</p></div>
        <div class="card p-4">${tf(s, 'content').replace(/\n/g, '<br>')}</div>
    </div><div class="col-lg-4">
        ${s.project_title ? `<div class="card p-3 mb-3"><h6 class="text-primary"><i class="bi bi-folder me-2"></i>${t('research.project')}</h6><a href="#/research/projects/${s.project_slug}">${s.project_title}</a></div>` : ''}
        ${s.document ? `<div class="card p-3 mb-3"><h6 class="text-primary"><i class="bi bi-file-pdf me-2"></i>${t('research.document')}</h6><a href="${s.document}" class="btn btn-outline-primary btn-sm w-100" download><i class="bi bi-download me-1"></i>${t('research.download')}</a></div>` : ''}
    </div></div></div>`;
}

async function renderProjectList() {
    const projects = await api.get('/research/projects');
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('research.projects.title')}</h1></div></div>
    <div class="container py-4">
    ${projects.length ? `<div class="row g-4">${projects.map(p => `
        <div class="col-md-6"><div class="card h-100"><div class="card-body">
            <h5 class="card-title">${tf(p, 'title')}</h5><p class="card-text text-muted">${truncate(tf(p, 'description'), 30)}</p>
            <p class="small text-muted"><i class="bi bi-calendar me-1"></i>${fmtDate(p.start_date)}${p.end_date ? ' – ' + fmtDate(p.end_date) : ''}</p>
            <div class="mb-3">${(p.researchers || []).map(r => `<span class="badge bg-green me-1"><i class="bi bi-person me-1"></i>${r.first_name} ${r.last_name}</span>`).join('')}</div>
            <a href="#/research/projects/${p.slug}" class="btn btn-primary btn-sm">${t('research.view_project')}</a>
        </div></div></div>`).join('')}</div>`
    : `<div class="text-center py-5"><i class="bi bi-folder-x display-1 text-muted"></i><p class="mt-3 text-muted">${t('research.projects.empty')}</p></div>`}
    </div>`;
}

async function renderProjectDetail(slug) {
    const p = await api.get(`/research/projects/${slug}`);
    return `
    <div class="page-header"><div class="container">
        <nav aria-label="breadcrumb"><ol class="breadcrumb mb-2"><li class="breadcrumb-item"><a href="#/research/projects" class="text-light">${t('research.projects.title')}</a></li><li class="breadcrumb-item active text-light">${truncate(tf(p,'title'),5)}</li></ol></nav>
        <h1>${tf(p, 'title')}</h1>
    </div></div>
    <div class="container py-4"><div class="row"><div class="col-lg-8">
        <div class="card p-4 mb-4">${tf(p, 'description').replace(/\n/g, '<br>')}</div>
        ${p.studies && p.studies.length ? `<h3 class="section-title mb-4">${t('research.project_studies')}</h3><div class="row g-4">${p.studies.map(s => `
            <div class="col-md-6"><div class="card h-100"><div class="card-body"><h6 class="card-title">${tf(s,'title')}</h6><p class="text-muted small">${truncate(tf(s,'abstract'),20)}</p><a href="#/research/${s.slug}" class="btn btn-sm btn-outline-primary">${t('home.read')}</a></div></div></div>`).join('')}</div>` : ''}
    </div><div class="col-lg-4"><div class="card p-3"><h6 class="text-primary">${t('research.researchers')}</h6><ul class="list-unstyled mb-0">
        ${(p.researchers || []).map(r => `<li class="mb-2"><i class="bi bi-person-circle me-1 text-primary"></i>${r.first_name} ${r.last_name}${r.institution ? `<br><small class="text-muted ms-4">${r.institution}</small>` : ''}</li>`).join('')}
    </ul></div></div></div></div>`;
}

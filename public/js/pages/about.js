import { t } from '../i18n.js';

export async function render() {
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('about.title')}</h1><p class="lead">${t('about.sub')}</p></div></div>
    <div class="container py-4">
        <div class="row g-5 align-items-center">
            <div class="col-lg-6">
                <h2 class="section-title">Micogranja Seshi</h2>
                <p class="mt-4">${t('about.p1')}</p><p>${t('about.p2')}</p>
            </div>
            <div class="col-lg-6 text-center">
                <div class="img-placeholder rounded" style="min-height:300px;border-radius:1rem!important"><i class="bi bi-flower2" style="font-size:4rem"></i></div>
            </div>
        </div>
        <div class="row g-4 mt-5 text-center">
            <div class="col-md-4"><div class="feature-icon mx-auto"><i class="bi bi-eyeglasses"></i></div><h5>${t('about.mission')}</h5><p class="text-muted">${t('about.mission.d')}</p></div>
            <div class="col-md-4"><div class="feature-icon mx-auto" style="background:var(--seshi-earth)"><i class="bi bi-star"></i></div><h5>${t('about.vision')}</h5><p class="text-muted">${t('about.vision.d')}</p></div>
            <div class="col-md-4"><div class="feature-icon mx-auto" style="background:var(--seshi-green-dark)"><i class="bi bi-heart"></i></div><h5>${t('about.values')}</h5><p class="text-muted">${t('about.values.d')}</p></div>
        </div>
    </div>`;
}

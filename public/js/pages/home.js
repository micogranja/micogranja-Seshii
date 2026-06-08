import { t, tf } from '../i18n.js';
import { api } from '../api.js';

function truncate(text, words = 25) {
    if (!text) return '';
    const arr = text.split(/\s+/);
    return arr.length > words ? arr.slice(0, words).join(' ') + '...' : text;
}

function studyCard(s) {
    return `<div class="col-md-4"><div class="card h-100">
        ${s.image ? `<img src="${s.image}" class="card-img-top" alt="">` : '<div class="img-placeholder"><i class="bi bi-journal-richtext"></i></div>'}
        <div class="card-body"><small class="text-muted"><i class="bi bi-person me-1"></i>${s.author_name}</small>
        <h5 class="card-title mt-2">${tf(s, 'title')}</h5>
        <p class="card-text text-muted small">${truncate(tf(s, 'abstract'))}</p></div>
        <div class="card-footer bg-transparent border-0"><a href="#/research/${s.slug}" class="btn btn-primary btn-sm w-100">${t('read.study')}</a></div>
    </div></div>`;
}
function productCard(p) {
    return `<div class="col-md-3"><div class="card h-100">
        ${p.image ? `<img src="${p.image}" class="card-img-top" alt="">` : '<div class="img-placeholder"><i class="bi bi-box-seam"></i></div>'}
        <div class="card-body"><h6 class="card-title">${tf(p, 'name')}</h6><p class="product-price">$${p.price}</p></div>
        <div class="card-footer bg-transparent border-0"><a href="#/shop/${p.slug}" class="btn btn-primary btn-sm w-100">${t('view.product')}</a></div>
    </div></div>`;
}
function articleCard(a) {
    return `<div class="col-md-4"><div class="card h-100">
        ${a.image ? `<img src="${a.image}" class="card-img-top" alt="">` : '<div class="img-placeholder"><i class="bi bi-file-earmark-text"></i></div>'}
        <div class="card-body"><h5 class="card-title">${tf(a, 'title')}</h5>
        <p class="card-text text-muted small">${truncate(tf(a, 'excerpt'), 20)}</p></div>
        <div class="card-footer bg-transparent border-0"><a href="#/blog/${a.slug}" class="btn btn-outline-primary btn-sm w-100">${t('read.article')}</a></div>
    </div></div>`;
}

export async function render() {
    const [studies, products, articles, carouselImages] = await Promise.all([
        api.get('/research/studies?limit=3').catch(() => []),
        api.get('/shop/products?featured=1&limit=4').catch(() => []),
        api.get('/blog/articles?limit=3').catch(() => []),
        api.get('/carousel').catch(() => []),
    ]);

    const slides = carouselImages.length ? carouselImages : [
        { url: '' }, { url: '' }, { url: '' }
    ];

    return `
    <section class="hero-carousel-section position-relative">
        <!-- Carousel background -->
        <div id="heroCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="4000">
            <div class="carousel-inner">
                ${slides.map((img, i) => `<div class="carousel-item${i === 0 ? ' active' : ''}">
                    <div class="hero-slide" style="background-image:url('${img.url}')"></div>
                </div>`).join('')}
            </div>
        </div>
        <!-- Content overlay -->
        <div class="hero-overlay text-center text-white">
            <div class="container">
                <img src="/img/logo.png" alt="Seshii" class="mb-4 rounded-circle shadow-lg" style="max-height:260px; border: 6px solid #d4a03c; padding: 5px; background: #fff; position:relative; z-index:2;">
                <h1 class="display-4 fw-bold mb-3">${t('home.hero.title')}</h1>
                <p class="lead col-lg-8 mx-auto mb-4">${t('home.hero.sub')}</p>
                <div class="d-flex gap-3 justify-content-center flex-wrap">
                    <a href="#/research" class="btn btn-light btn-lg px-4"><i class="bi bi-search me-2"></i>${t('home.hero.research')}</a>
                    <a href="#/shop" class="btn btn-outline-light btn-lg px-4"><i class="bi bi-shop me-2"></i>${t('home.hero.shop')}</a>
                </div>
            </div>
        </div>
    </section>
    <section class="py-5"><div class="container"><div class="row g-4 text-center">
        <div class="col-md-3"><div class="feature-icon mx-auto"><i class="bi bi-search"></i></div><h5>${t('home.feat.research')}</h5><p class="text-muted small">${t('home.feat.research.d')}</p><a href="#/research" class="btn btn-outline-primary btn-sm">${t('home.more')}</a></div>
        <div class="col-md-3"><div class="feature-icon mx-auto" style="background:var(--seshi-earth)"><i class="bi bi-shop"></i></div><h5>${t('home.feat.shop')}</h5><p class="text-muted small">${t('home.feat.shop.d')}</p><a href="#/shop" class="btn btn-outline-primary btn-sm">${t('home.buy')}</a></div>
        <div class="col-md-3"><div class="feature-icon mx-auto" style="background:var(--seshi-green-dark)"><i class="bi bi-tree"></i></div><h5>${t('home.feat.cultivation')}</h5><p class="text-muted small">${t('home.feat.cultivation.d')}</p><a href="#/cultivation" class="btn btn-outline-primary btn-sm">${t('home.learn')}</a></div>
        <div class="col-md-3"><div class="feature-icon mx-auto" style="background:#5e548e"><i class="bi bi-journal-text"></i></div><h5>${t('home.feat.blog')}</h5><p class="text-muted small">${t('home.feat.blog.d')}</p><a href="#/blog" class="btn btn-outline-primary btn-sm">${t('home.read')}</a></div>
    </div></div></section>
    ${studies.length ? `<section class="py-5 bg-white"><div class="container"><h2 class="section-title mb-4">${t('home.latest_studies')}</h2><div class="row g-4">${studies.map(studyCard).join('')}</div></div></section>` : ''}
    ${products.length ? `<section class="py-5"><div class="container"><h2 class="section-title mb-4">${t('home.featured_products')}</h2><div class="row g-4">${products.map(productCard).join('')}</div></div></section>` : ''}
    ${articles.length ? `<section class="py-5 bg-white"><div class="container"><h2 class="section-title mb-4">${t('home.latest_articles')}</h2><div class="row g-4">${articles.map(articleCard).join('')}</div></div></section>` : ''}`;
}

export function init() {
    const el = document.getElementById('heroCarousel');
    if (el) new bootstrap.Carousel(el, { interval: 4000, ride: 'carousel' });
}

import { t } from '../i18n.js';
import { api } from '../api.js';

export async function render() {
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('contact.title')}</h1><p class="lead">${t('contact.sub')}</p></div></div>
    <div class="container py-4"><div class="row g-5">
        <div class="col-lg-7"><div class="card p-4"><h5 class="mb-3">${t('contact.send_title')}</h5>
            <form id="contact-form">
                <div class="mb-3"><label class="form-label">${t('contact.name')}</label><input type="text" id="c-name" class="form-control" required></div>
                <div class="mb-3"><label class="form-label">${t('contact.email')}</label><input type="email" id="c-email" class="form-control" required></div>
                <div class="mb-3"><label class="form-label">${t('contact.subject')}</label><input type="text" id="c-subject" class="form-control" required></div>
                <div class="mb-3"><label class="form-label">${t('contact.message')}</label><textarea id="c-message" class="form-control" rows="5" required></textarea></div>
                <button type="submit" class="btn btn-primary mt-3"><i class="bi bi-send me-2"></i>${t('contact.send')}</button>
            </form>
        </div></div>
        <div class="col-lg-5"><div class="card p-4"><h5 class="mb-3">${t('contact.info')}</h5>
            <ul class="list-unstyled">
                <li class="mb-3"><i class="bi bi-envelope text-primary me-2 fs-5"></i>contacto@micogranjas-eshi.com</li>
                <li class="mb-3"><i class="bi bi-telephone text-primary me-2 fs-5"></i>+52 (xxx) xxx-xxxx</li>
                <li class="mb-3"><i class="bi bi-geo-alt text-primary me-2 fs-5"></i>México</li>
                <li class="mb-3"><i class="bi bi-clock text-primary me-2 fs-5"></i>${t('contact.hours')}</li>
            </ul>
        </div></div>
    </div></div>`;
}

export function init() {
    document.getElementById('contact-form')?.addEventListener('submit', async e => {
        e.preventDefault();
        const body = {
            name: document.getElementById('c-name').value.trim(),
            email: document.getElementById('c-email').value.trim(),
            subject: document.getElementById('c-subject').value.trim(),
            message: document.getElementById('c-message').value.trim(),
        };
        try {
            await api.post('/contact', body);
            window.seshiApp.showToast(t('contact.success'));
            document.getElementById('contact-form').reset();
        } catch (err) {
            window.seshiApp.showToast(err.message, 'error');
        }
    });
}

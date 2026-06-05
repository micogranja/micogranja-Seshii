import { t } from '../i18n.js';
import { api } from '../api.js';

export async function render(action) {
    if (action === 'register') return renderRegister();
    if (action === 'profile') return renderProfile();
    return renderLogin();
}

export function init(action) {
    if (action === 'login') {
        document.getElementById('login-form')?.addEventListener('submit', async e => {
            e.preventDefault();
            try {
                const data = await api.post('/auth/login', {
                    username: document.getElementById('l-user').value.trim(),
                    password: document.getElementById('l-pass').value,
                });
                window.seshiApp.setAuth(data.token, data.user);
                window.seshiApp.showToast(t('auth.welcome'));
                location.hash = '#/';
            } catch (err) {
                window.seshiApp.showToast(err.message, 'error');
            }
        });
    }
    if (action === 'register') {
        document.getElementById('register-form')?.addEventListener('submit', async e => {
            e.preventDefault();
            const password = document.getElementById('r-pass').value;
            const password2 = document.getElementById('r-pass2').value;
            if (password !== password2) return window.seshiApp.showToast('Las contraseñas no coinciden.', 'error');
            try {
                const data = await api.post('/auth/register', {
                    username: document.getElementById('r-user').value.trim(),
                    email: document.getElementById('r-email').value.trim(),
                    first_name: document.getElementById('r-fname').value.trim(),
                    last_name: document.getElementById('r-lname').value.trim(),
                    role: document.getElementById('r-role').value,
                    password,
                });
                window.seshiApp.setAuth(data.token, data.user);
                window.seshiApp.showToast(t('auth.register_success'));
                location.hash = '#/';
            } catch (err) {
                window.seshiApp.showToast(err.message, 'error');
            }
        });
    }
    if (action === 'profile') {
        document.getElementById('profile-form')?.addEventListener('submit', async e => {
            e.preventDefault();
            try {
                const form = new FormData();
                form.append('first_name', document.getElementById('p-fname').value);
                form.append('last_name', document.getElementById('p-lname').value);
                form.append('email', document.getElementById('p-email').value);
                form.append('bio', document.getElementById('p-bio').value);
                form.append('institution', document.getElementById('p-inst').value);
                form.append('phone', document.getElementById('p-phone').value);
                const fileInput = document.getElementById('p-avatar');
                if (fileInput.files.length) form.append('avatar', fileInput.files[0]);
                const user = await api.upload('/auth/profile', form);
                localStorage.setItem('seshi_user', JSON.stringify(user));
                window.seshiApp.showToast(t('profile.updated'));
            } catch (err) {
                window.seshiApp.showToast(err.message, 'error');
            }
        });
    }
}

function renderLogin() {
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('auth.login_title')}</h1></div></div>
    <div class="container py-4"><div class="row justify-content-center"><div class="col-md-5"><div class="card p-4">
        <form id="login-form">
            <div class="mb-3"><label class="form-label">${t('auth.username')}</label><input type="text" id="l-user" class="form-control" required></div>
            <div class="mb-3"><label class="form-label">${t('auth.password')}</label><input type="password" id="l-pass" class="form-control" required></div>
            <button type="submit" class="btn btn-primary w-100 mt-3">${t('nav.login')}</button>
        </form>
        <p class="text-center mt-3 mb-0">${t('auth.no_account')} <a href="#/register">${t('nav.register')}</a></p>
    </div></div></div></div>`;
}

function renderRegister() {
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('auth.create')}</h1></div></div>
    <div class="container py-4"><div class="row justify-content-center"><div class="col-md-6"><div class="card p-4">
        <form id="register-form">
            <div class="mb-3"><label class="form-label">${t('auth.username')}</label><input type="text" id="r-user" class="form-control" required></div>
            <div class="mb-3"><label class="form-label">${t('auth.email')}</label><input type="email" id="r-email" class="form-control" required></div>
            <div class="row"><div class="col-md-6 mb-3"><label class="form-label">${t('auth.first_name')}</label><input type="text" id="r-fname" class="form-control"></div>
            <div class="col-md-6 mb-3"><label class="form-label">${t('auth.last_name')}</label><input type="text" id="r-lname" class="form-control"></div></div>
            <div class="mb-3"><label class="form-label">${t('auth.role')}</label><select id="r-role" class="form-select"><option value="client">${t('auth.client')}</option><option value="researcher">${t('auth.researcher')}</option></select></div>
            <div class="mb-3"><label class="form-label">${t('auth.password')}</label><input type="password" id="r-pass" class="form-control" minlength="8" required></div>
            <div class="mb-3"><label class="form-label">${t('auth.password')} (confirmar)</label><input type="password" id="r-pass2" class="form-control" minlength="8" required></div>
            <button type="submit" class="btn btn-primary w-100 mt-3">${t('nav.register')}</button>
        </form>
        <p class="text-center mt-3 mb-0">${t('auth.has_account')} <a href="#/login">${t('nav.login')}</a></p>
    </div></div></div></div>`;
}

async function renderProfile() {
    const user = window.seshiApp.getUser();
    if (!user) { location.hash = '#/login'; return '<div></div>'; }
    let profile;
    try { profile = await api.get('/auth/profile'); } catch { profile = user; }
    return `
    <div class="page-header text-center"><div class="container"><h1>${t('profile.title')}</h1></div></div>
    <div class="container py-4"><div class="row justify-content-center"><div class="col-md-8"><div class="card p-4">
        <div class="text-center mb-4">
            ${profile.avatar ? `<img src="${profile.avatar}" class="rounded-circle" width="120" height="120" style="object-fit:cover" alt="">` : '<div class="feature-icon mx-auto" style="width:120px;height:120px;font-size:3rem"><i class="bi bi-person"></i></div>'}
            <h4 class="mt-3">${profile.first_name} ${profile.last_name}</h4>
            <span class="badge bg-green">${t('auth.' + profile.role)}</span>
        </div>
        <form id="profile-form">
            <div class="row"><div class="col-md-6 mb-3"><label class="form-label">${t('auth.first_name')}</label><input type="text" id="p-fname" class="form-control" value="${profile.first_name || ''}"></div>
            <div class="col-md-6 mb-3"><label class="form-label">${t('auth.last_name')}</label><input type="text" id="p-lname" class="form-control" value="${profile.last_name || ''}"></div></div>
            <div class="mb-3"><label class="form-label">${t('auth.email')}</label><input type="email" id="p-email" class="form-control" value="${profile.email || ''}"></div>
            <div class="mb-3"><label class="form-label">${t('profile.bio')}</label><textarea id="p-bio" class="form-control" rows="3">${profile.bio || ''}</textarea></div>
            <div class="mb-3"><label class="form-label">${t('profile.institution')}</label><input type="text" id="p-inst" class="form-control" value="${profile.institution || ''}"></div>
            <div class="mb-3"><label class="form-label">${t('profile.phone')}</label><input type="text" id="p-phone" class="form-control" value="${profile.phone || ''}"></div>
            <div class="mb-3"><label class="form-label">${t('profile.avatar')}</label><input type="file" id="p-avatar" class="form-control" accept="image/*"></div>
            <button type="submit" class="btn btn-primary mt-3">${t('profile.save')}</button>
        </form>
    </div></div></div></div>`;
}

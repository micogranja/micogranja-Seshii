// ── Internationalization ────────────────────────────────────
const translations = {
    es: {
        'nav.home': 'Inicio', 'nav.research': 'Investigación', 'nav.shop': 'Tienda',
        'nav.cultivation': 'Cultivo', 'nav.blog': 'Artículos', 'nav.contact': 'Contacto',
        'nav.login': 'Ingresar', 'nav.register': 'Registrarse', 'nav.logout': 'Cerrar sesión',
        'nav.profile': 'Mi perfil', 'nav.orders': 'Mis órdenes', 'nav.about': 'Nosotros',
        'footer.desc': 'Investigación, cultivo y comercialización de hongos comestibles y medicinales. Ciencia y naturaleza al servicio de la salud.',
        'footer.nav': 'Navegación', 'footer.resources': 'Recursos', 'footer.location': 'México',
        'footer.rights': 'Todos los derechos reservados.',
        'home.hero.title': 'Micogranja Seshi',
        'home.hero.sub': 'Investigación, cultivo y comercialización de hongos comestibles y medicinales. Ciencia y naturaleza al servicio de tu bienestar.',
        'home.hero.research': 'Explorar investigación', 'home.hero.shop': 'Ver tienda',
        'home.feat.research': 'Investigación', 'home.feat.research.d': 'Estudios científicos sobre micología.',
        'home.feat.shop': 'Tienda', 'home.feat.shop.d': 'Micelio, kits de cultivo y hongos cosechados.',
        'home.feat.cultivation': 'Cultivo', 'home.feat.cultivation.d': 'Guías técnicas y métodos de cultivo.',
        'home.feat.blog': 'Artículos', 'home.feat.blog.d': 'Blog científico y publicaciones.',
        'home.more': 'Ver más', 'home.buy': 'Comprar', 'home.learn': 'Aprender', 'home.read': 'Leer',
        'home.latest_studies': 'Últimas investigaciones', 'home.featured_products': 'Productos destacados',
        'home.latest_articles': 'Últimos artículos', 'read.study': 'Leer estudio', 'view.product': 'Ver producto',
        'read.article': 'Leer artículo',
        'about.title': 'Sobre Nosotros', 'about.sub': 'Conoce nuestra historia y misión',
        'about.p1': 'Somos una empresa dedicada a la investigación, cultivo y criadero de hongos comestibles y medicinales. Nuestro objetivo es conectar la ciencia con la naturaleza para ofrecer productos de la más alta calidad.',
        'about.p2': 'Trabajamos de la mano con investigadores y académicos para difundir el conocimiento micológico y ofrecer soluciones innovadoras basadas en hongos.',
        'about.mission': 'Misión', 'about.mission.d': 'Investigar, cultivar y comercializar hongos de alta calidad, promoviendo el conocimiento científico y el respeto por la naturaleza.',
        'about.vision': 'Visión', 'about.vision.d': 'Ser referentes en investigación micológica y producción sustentable de hongos en América Latina.',
        'about.values': 'Valores', 'about.values.d': 'Ciencia, sustentabilidad, calidad, innovación y responsabilidad social.',
        'research.title': 'Estudios Científicos', 'research.sub': 'Publicaciones e investigaciones sobre micología',
        'research.projects': 'Ver proyectos', 'research.empty': 'Aún no hay estudios publicados.',
        'research.projects.title': 'Proyectos de Investigación', 'research.projects.empty': 'No hay proyectos disponibles.',
        'research.view_project': 'Ver proyecto', 'research.project_studies': 'Estudios del proyecto',
        'research.abstract': 'Resumen', 'research.project': 'Proyecto', 'research.document': 'Documento',
        'research.download': 'Descargar PDF', 'research.researchers': 'Investigadores',
        'shop.title': 'Tienda', 'shop.sub': 'Micelio, kits de cultivo y hongos cosechados',
        'shop.categories': 'Categorías', 'shop.all': 'Todos', 'shop.search': 'Buscar',
        'shop.search.ph': 'Buscar productos...', 'shop.available': 'Disponible', 'shop.sold_out': 'Agotado',
        'shop.details': 'Ver detalles', 'shop.empty': 'No se encontraron productos.',
        'shop.in_stock': 'En stock', 'shop.units': 'disponibles', 'shop.add_cart': 'Agregar al carrito',
        'shop.not_available': 'El producto no está disponible', 'shop.description': 'Descripción',
        'cart.title': 'Carrito de compras', 'cart.product': 'Producto', 'cart.qty': 'Cantidad',
        'cart.price': 'Precio', 'cart.subtotal': 'Subtotal', 'cart.total': 'Total',
        'cart.continue': 'Seguir comprando', 'cart.checkout': 'Proceder al pago',
        'cart.empty': 'Tu carrito está vacío.', 'cart.go_shop': 'Ir a la tienda',
        'cart.added': 'Producto agregado al carrito.', 'cart.removed': 'Producto eliminado del carrito.',
        'checkout.title': 'Finalizar compra', 'checkout.shipping': 'Datos de envío',
        'checkout.address': 'Dirección de envío', 'checkout.notes': 'Notas adicionales',
        'checkout.confirm': 'Confirmar orden', 'checkout.summary': 'Resumen del pedido',
        'checkout.success': '¡Orden realizada con éxito!', 'checkout.verify': 'Verifica los datos ingresados.',
        'orders.title': 'Mis órdenes', 'orders.order': 'Orden', 'orders.date': 'Fecha',
        'orders.status': 'Estado', 'orders.view': 'Ver', 'orders.empty': 'Aún no tienes órdenes.',
        'orders.products': 'Productos', 'orders.address': 'Dirección', 'orders.notes': 'Notas',
        'cultivation.title': 'Guías de Cultivo', 'cultivation.sub': 'Técnicas, métodos y procesos para el cultivo de hongos',
        'cultivation.beginner': 'Principiante', 'cultivation.intermediate': 'Intermedio', 'cultivation.advanced': 'Avanzado',
        'cultivation.read': 'Leer guía', 'cultivation.empty': 'No hay guías disponibles.',
        'cultivation.author': 'Autor', 'cultivation.published': 'Publicado', 'cultivation.summary': 'Resumen',
        'blog.title': 'Artículos y Publicaciones', 'blog.sub': 'Blog científico sobre micología',
        'blog.search.ph': 'Buscar artículos...', 'blog.categories': 'Categorías', 'blog.tags': 'Etiquetas',
        'blog.read_more': 'Leer más', 'blog.empty': 'No se encontraron artículos.',
        'blog.related': 'Artículos relacionados',
        'contact.title': 'Contacto', 'contact.sub': '¿Tienes preguntas? Escríbenos',
        'contact.send_title': 'Envíanos un mensaje', 'contact.name': 'Nombre', 'contact.email': 'Correo electrónico',
        'contact.subject': 'Asunto', 'contact.message': 'Mensaje', 'contact.send': 'Enviar mensaje',
        'contact.info': 'Información de contacto', 'contact.hours': 'Lunes a Viernes, 9:00 - 18:00',
        'contact.success': '¡Mensaje enviado correctamente! Nos pondremos en contacto pronto.',
        'auth.create': 'Crear cuenta', 'auth.login_title': 'Iniciar sesión',
        'auth.username': 'Usuario', 'auth.password': 'Contraseña', 'auth.first_name': 'Nombre',
        'auth.last_name': 'Apellido', 'auth.email': 'Correo electrónico', 'auth.role': 'Tipo de cuenta',
        'auth.client': 'Cliente', 'auth.researcher': 'Investigador',
        'auth.has_account': '¿Ya tienes cuenta?', 'auth.no_account': '¿No tienes cuenta?',
        'auth.register_success': '¡Registro exitoso! Bienvenido/a.', 'auth.welcome': '¡Bienvenido/a de vuelta!',
        'profile.title': 'Mi perfil', 'profile.bio': 'Biografía', 'profile.institution': 'Institución',
        'profile.phone': 'Teléfono', 'profile.avatar': 'Foto de perfil', 'profile.save': 'Guardar cambios',
        'profile.updated': 'Perfil actualizado correctamente.',
        'status.pending': 'Pendiente', 'status.confirmed': 'Confirmado', 'status.shipped': 'Enviado',
        'status.delivered': 'Entregado', 'status.cancelled': 'Cancelado',
        'admin.title': 'Panel de Administración', 'admin.products': 'Productos', 'admin.articles': 'Artículos',
        'admin.guides': 'Guías', 'admin.studies': 'Estudios', 'admin.categories': 'Categorías',
        'admin.messages': 'Mensajes', 'admin.manage_products': 'Administrar productos de la tienda.',
        'admin.manage_articles': 'Administrar artículos del blog.', 'admin.manage_guides': 'Administrar guías de cultivo.',
        'admin.manage_studies': 'Administrar estudios científicos.', 'admin.manage_categories': 'Administrar categorías.',
        'admin.view_messages': 'Ver mensajes de contacto.', 'admin.add': 'Agregar nuevo',
        'admin.save': 'Guardar', 'admin.new_product': 'Nuevo producto', 'admin.new_article': 'Nuevo artículo',
        'admin.product_created': 'Producto creado correctamente.', 'admin.article_created': 'Artículo creado correctamente.',
    },
    en: {
        'nav.home': 'Home', 'nav.research': 'Research', 'nav.shop': 'Shop',
        'nav.cultivation': 'Cultivation', 'nav.blog': 'Articles', 'nav.contact': 'Contact',
        'nav.login': 'Log in', 'nav.register': 'Sign up', 'nav.logout': 'Log out',
        'nav.profile': 'My profile', 'nav.orders': 'My orders', 'nav.about': 'About us',
        'footer.desc': 'Research, cultivation and commercialization of edible and medicinal mushrooms. Science and nature at the service of health.',
        'footer.nav': 'Navigation', 'footer.resources': 'Resources', 'footer.location': 'Mexico',
        'footer.rights': 'All rights reserved.',
        'home.hero.title': 'Micogranja Seshi',
        'home.hero.sub': 'Research, cultivation and commercialization of edible and medicinal mushrooms. Science and nature at the service of your well-being.',
        'home.hero.research': 'Explore research', 'home.hero.shop': 'View shop',
        'home.feat.research': 'Research', 'home.feat.research.d': 'Scientific studies on mycology.',
        'home.feat.shop': 'Shop', 'home.feat.shop.d': 'Mycelium, growing kits and harvested mushrooms.',
        'home.feat.cultivation': 'Cultivation', 'home.feat.cultivation.d': 'Technical guides and cultivation methods.',
        'home.feat.blog': 'Articles', 'home.feat.blog.d': 'Scientific blog and publications.',
        'home.more': 'See more', 'home.buy': 'Buy', 'home.learn': 'Learn', 'home.read': 'Read',
        'home.latest_studies': 'Latest research', 'home.featured_products': 'Featured products',
        'home.latest_articles': 'Latest articles', 'read.study': 'Read study', 'view.product': 'View product',
        'read.article': 'Read article',
        'about.title': 'About Us', 'about.sub': 'Learn about our history and mission',
        'about.p1': 'We are a company dedicated to the research, cultivation and breeding of edible and medicinal mushrooms. Our goal is to connect science with nature to offer the highest quality products.',
        'about.p2': 'We work hand in hand with researchers and academics to spread mycological knowledge and offer innovative mushroom-based solutions.',
        'about.mission': 'Mission', 'about.mission.d': 'Research, cultivate and commercialize high-quality mushrooms, promoting scientific knowledge and respect for nature.',
        'about.vision': 'Vision', 'about.vision.d': 'To be leaders in mycological research and sustainable mushroom production in Latin America.',
        'about.values': 'Values', 'about.values.d': 'Science, sustainability, quality, innovation and social responsibility.',
        'research.title': 'Scientific Studies', 'research.sub': 'Publications and research on mycology',
        'research.projects': 'View projects', 'research.empty': 'No studies published yet.',
        'research.projects.title': 'Research Projects', 'research.projects.empty': 'No projects available.',
        'research.view_project': 'View project', 'research.project_studies': 'Project studies',
        'research.abstract': 'Abstract', 'research.project': 'Project', 'research.document': 'Document',
        'research.download': 'Download PDF', 'research.researchers': 'Researchers',
        'shop.title': 'Shop', 'shop.sub': 'Mycelium, growing kits and harvested mushrooms',
        'shop.categories': 'Categories', 'shop.all': 'All', 'shop.search': 'Search',
        'shop.search.ph': 'Search products...', 'shop.available': 'Available', 'shop.sold_out': 'Sold out',
        'shop.details': 'View details', 'shop.empty': 'No products found.',
        'shop.in_stock': 'In stock', 'shop.units': 'available', 'shop.add_cart': 'Add to cart',
        'shop.not_available': 'Product is not available', 'shop.description': 'Description',
        'cart.title': 'Shopping cart', 'cart.product': 'Product', 'cart.qty': 'Quantity',
        'cart.price': 'Price', 'cart.subtotal': 'Subtotal', 'cart.total': 'Total',
        'cart.continue': 'Continue shopping', 'cart.checkout': 'Proceed to checkout',
        'cart.empty': 'Your cart is empty.', 'cart.go_shop': 'Go to shop',
        'cart.added': 'Product added to cart.', 'cart.removed': 'Product removed from cart.',
        'checkout.title': 'Checkout', 'checkout.shipping': 'Shipping details',
        'checkout.address': 'Shipping address', 'checkout.notes': 'Additional notes',
        'checkout.confirm': 'Confirm order', 'checkout.summary': 'Order summary',
        'checkout.success': 'Order placed successfully!', 'checkout.verify': 'Please verify the entered data.',
        'orders.title': 'My orders', 'orders.order': 'Order', 'orders.date': 'Date',
        'orders.status': 'Status', 'orders.view': 'View', 'orders.empty': "You don't have any orders yet.",
        'orders.products': 'Products', 'orders.address': 'Address', 'orders.notes': 'Notes',
        'cultivation.title': 'Cultivation Guides', 'cultivation.sub': 'Techniques, methods and processes for mushroom cultivation',
        'cultivation.beginner': 'Beginner', 'cultivation.intermediate': 'Intermediate', 'cultivation.advanced': 'Advanced',
        'cultivation.read': 'Read guide', 'cultivation.empty': 'No guides available.',
        'cultivation.author': 'Author', 'cultivation.published': 'Published', 'cultivation.summary': 'Summary',
        'blog.title': 'Articles and Publications', 'blog.sub': 'Scientific blog about mycology',
        'blog.search.ph': 'Search articles...', 'blog.categories': 'Categories', 'blog.tags': 'Tags',
        'blog.read_more': 'Read more', 'blog.empty': 'No articles found.',
        'blog.related': 'Related articles',
        'contact.title': 'Contact', 'contact.sub': 'Have questions? Write to us',
        'contact.send_title': 'Send us a message', 'contact.name': 'Name', 'contact.email': 'Email',
        'contact.subject': 'Subject', 'contact.message': 'Message', 'contact.send': 'Send message',
        'contact.info': 'Contact information', 'contact.hours': 'Monday to Friday, 9:00 - 18:00',
        'contact.success': 'Message sent successfully! We will get in touch soon.',
        'auth.create': 'Create account', 'auth.login_title': 'Log in',
        'auth.username': 'Username', 'auth.password': 'Password', 'auth.first_name': 'First name',
        'auth.last_name': 'Last name', 'auth.email': 'Email', 'auth.role': 'Account type',
        'auth.client': 'Client', 'auth.researcher': 'Researcher',
        'auth.has_account': 'Already have an account?', 'auth.no_account': "Don't have an account?",
        'auth.register_success': 'Registration successful! Welcome.', 'auth.welcome': 'Welcome back!',
        'profile.title': 'My profile', 'profile.bio': 'Biography', 'profile.institution': 'Institution',
        'profile.phone': 'Phone', 'profile.avatar': 'Profile photo', 'profile.save': 'Save changes',
        'profile.updated': 'Profile updated successfully.',
        'status.pending': 'Pending', 'status.confirmed': 'Confirmed', 'status.shipped': 'Shipped',
        'status.delivered': 'Delivered', 'status.cancelled': 'Cancelled',
        'admin.title': 'Admin Panel', 'admin.products': 'Products', 'admin.articles': 'Articles',
        'admin.guides': 'Guides', 'admin.studies': 'Studies', 'admin.categories': 'Categories',
        'admin.messages': 'Messages', 'admin.manage_products': 'Manage shop products.',
        'admin.manage_articles': 'Manage blog articles.', 'admin.manage_guides': 'Manage cultivation guides.',
        'admin.manage_studies': 'Manage scientific studies.', 'admin.manage_categories': 'Manage categories.',
        'admin.view_messages': 'View contact messages.', 'admin.add': 'Add new',
        'admin.save': 'Save', 'admin.new_product': 'New product', 'admin.new_article': 'New article',
        'admin.product_created': 'Product created successfully.', 'admin.article_created': 'Article created successfully.',
    }
};

let currentLang = localStorage.getItem('seshi_lang') || 'es';

export function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations['es'][key] || key;
}

export function getLang() { return currentLang; }

export function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('seshi_lang', lang);
    document.documentElement.lang = lang;
    document.getElementById('current-lang', lang === 'es' ? 'ES' : 'EN');
    // Update all static i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        const icon = el.querySelector('i');
        if (icon) {
            el.innerHTML = '';
            el.appendChild(icon);
            el.appendChild(document.createTextNode(t(key)));
        } else {
            el.textContent = t(key);
        }
    });
    document.getElementById('current-lang').textContent = lang === 'es' ? 'ES' : 'EN';
}

// Get translated field (content vs content_en)
export function tf(obj, field) {
    if (currentLang === 'en' && obj[field + '_en']) return obj[field + '_en'];
    return obj[field] || '';
}

# Documentación del Código Fuente – Micogranja Seshi

## 1. Tecnologías Utilizadas

| Tecnología          | Versión   | Propósito                        |
|---------------------|-----------|----------------------------------|
| Python              | 3.10+     | Lenguaje de programación         |
| Django              | 4.2 LTS   | Framework web backend            |
| SQLite              | 3.x       | Base de datos (desarrollo)       |
| Bootstrap           | 5.3       | Framework CSS frontend           |
| Bootstrap Icons     | 1.11      | Iconografía                      |
| django-crispy-forms | 2.0       | Renderizado de formularios       |
| Pillow              | 10.0+     | Procesamiento de imágenes        |

---

## 2. Organización del Código

### 2.1 Aplicaciones Django

Cada módulo es una app independiente en `apps/`:

| App          | Responsabilidad                                          |
|--------------|----------------------------------------------------------|
| `core`       | Página de inicio y página "Acerca de"                    |
| `users`      | Registro, login, logout, gestión de perfiles             |
| `research`   | Estudios científicos y proyectos de investigación         |
| `shop`       | Catálogo de productos, carrito y órdenes de compra       |
| `cultivation`| Guías técnicas y métodos de cultivo                      |
| `blog`       | Artículos, categorías y etiquetas                        |
| `contact`    | Formulario de contacto                                   |

### 2.2 Estructura de cada app

```
apps/[nombre]/
├── __init__.py
├── apps.py          # Configuración de la app
├── models.py        # Modelos de datos
├── views.py         # Lógica de vistas
├── urls.py          # Rutas de la app
├── admin.py         # Configuración del admin
├── forms.py         # Formularios (cuando aplica)
└── context_processors.py  # Procesadores de contexto (shop)
```

---

## 3. Patrones y Buenas Prácticas

### 3.1 Vistas basadas en clases (CBV)
Se utilizan vistas genéricas de Django para mantener código limpio:
- `ListView` para listados paginados
- `DetailView` para páginas de detalle
- `TemplateView` para páginas estáticas
- `View` personalizada para lógica de negocio (carrito, checkout)

### 3.2 Queryset optimizado
Uso consistente de `select_related()` y `prefetch_related()` para evitar
consultas N+1.

### 3.3 Internacionalización
- Todas las cadenas de texto usan `gettext_lazy` (`_()`)
- Cada modelo tiene campos `*_en` para traducciones de contenido
- Templates usan `{% trans %}` y `{% blocktrans %}`

### 3.4 Seguridad
- CSRF habilitado en todos los formularios POST
- Validación en formularios Django (backend)
- `LoginRequiredMixin` para vistas protegidas
- Contraseñas con hash PBKDF2 (default Django)
- Middleware de seguridad: XFrameOptions, Clickjacking

### 3.5 Manejo de errores
- Mensajes amigables con `django.contrib.messages`
- Validación de stock antes de agregar al carrito
- Try/except en operaciones de carrito
- Logging de errores a archivo (`logs/seshi_errors.log`)

---

## 4. Comandos de Desarrollo

```bash
# Crear entorno virtual
python -m venv venv
venv\Scripts\activate          # Windows
source venv/bin/activate        # Linux/Mac

# Instalar dependencias
pip install -r requirements.txt

# Crear migraciones y base de datos
python manage.py makemigrations
python manage.py migrate

# Crear superusuario
python manage.py createsuperuser

# Compilar traducciones
python manage.py compilemessages

# Ejecutar servidor de desarrollo
python manage.py runserver
```

---

## 5. Variables de Entorno (Producción)

| Variable                | Descripción                    | Ejemplo                   |
|-------------------------|--------------------------------|---------------------------|
| `DJANGO_SECRET_KEY`     | Clave secreta de Django        | (generar con herramienta) |
| `DJANGO_DEBUG`          | Modo debug                     | False                     |
| `DJANGO_ALLOWED_HOSTS`  | Hosts permitidos               | mi-dominio.com            |

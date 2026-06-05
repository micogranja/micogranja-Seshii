# Diseño del Software – Micogranja Seshi

## 1. Arquitectura del Sistema

### 1.1 Patrón Arquitectónico: MTV (Model-Template-View)
Django implementa el patrón MTV, equivalente a MVC:
- **Model**: Define la estructura de datos y la lógica de negocio.
- **Template**: Genera la interfaz HTML con el sistema de plantillas Django.
- **View**: Controla la lógica de presentación y conecta modelos con templates.

### 1.2 Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────┐
│                    CLIENTE (Browser)                 │
│    HTML/CSS/JS + Bootstrap 5 + Django Templates      │
└─────────────────┬───────────────────────────────────┘
                  │ HTTP/HTTPS
┌─────────────────┴───────────────────────────────────┐
│                   SERVIDOR WEB                       │
│              Django + WSGI/ASGI                      │
│                                                      │
│  ┌─────────────────────────────────────────────┐     │
│  │              MIDDLEWARE                      │     │
│  │  Security · Session · Locale · CSRF · Auth   │     │
│  └─────────────────────────────────────────────┘     │
│                                                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐             │
│  │   core   │ │  users   │ │ research │             │
│  │  (Home)  │ │  (Auth)  │ │(Estudios)│             │
│  └──────────┘ └──────────┘ └──────────┘             │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐             │
│  │   shop   │ │cultivat. │ │   blog   │             │
│  │ (Tienda) │ │(Cultivo) │ │(Artícul.)│             │
│  └──────────┘ └──────────┘ └──────────┘             │
│  ┌──────────┐                                        │
│  │ contact  │                                        │
│  │(Contacto)│                                        │
│  └──────────┘                                        │
│                                                      │
│  ┌─────────────────────────────────────────────┐     │
│  │              ORM (Django Models)              │     │
│  └─────────────────┬───────────────────────────┘     │
└────────────────────┼────────────────────────────────┘
                     │
┌────────────────────┴────────────────────────────────┐
│           BASE DE DATOS                              │
│    SQLite (desarrollo) / PostgreSQL (producción)     │
└─────────────────────────────────────────────────────┘
```

---

## 2. Estructura del Proyecto

```
seshi/
├── manage.py                 # Comando principal Django
├── requirements.txt          # Dependencias Python
├── seshi/                    # Configuración del proyecto
│   ├── settings.py           # Configuración general
│   ├── urls.py               # Enrutamiento principal
│   ├── wsgi.py               # Servidor WSGI
│   └── asgi.py               # Servidor ASGI
├── apps/                     # Aplicaciones del sistema
│   ├── core/                 # Módulo de inicio
│   ├── users/                # Autenticación y perfiles
│   ├── research/             # Investigación científica
│   ├── shop/                 # Tienda y carrito
│   ├── cultivation/          # Guías de cultivo
│   ├── blog/                 # Artículos y publicaciones
│   └── contact/              # Formulario de contacto
├── templates/                # Plantillas HTML
│   ├── base.html             # Template base
│   ├── includes/             # Componentes reutilizables
│   └── [app]/                # Templates por módulo
├── static/                   # Archivos estáticos
│   └── css/styles.css        # Estilos principales
├── locale/                   # Archivos de traducción i18n
│   ├── es/LC_MESSAGES/       # Español
│   └── en/LC_MESSAGES/       # Inglés
├── media/                    # Archivos subidos por usuarios
├── logs/                     # Logs del sistema
└── Documentación/            # Documentación del proyecto
```

---

## 3. Diseño de Base de Datos

### 3.1 Modelos principales

#### User (apps.users)
| Campo       | Tipo          | Descripción                |
|-------------|---------------|----------------------------|
| username    | CharField     | Nombre de usuario único    |
| email       | EmailField    | Correo electrónico         |
| first_name  | CharField     | Nombre                     |
| last_name   | CharField     | Apellido                   |
| role        | CharField     | admin/researcher/client    |
| bio         | TextField     | Biografía                  |
| institution | CharField     | Institución                |
| avatar      | ImageField    | Foto de perfil             |
| phone       | CharField     | Teléfono                   |

#### Product (apps.shop)
| Campo         | Tipo           | Descripción           |
|---------------|----------------|-----------------------|
| name          | CharField      | Nombre del producto   |
| name_en       | CharField      | Nombre en inglés      |
| slug          | SlugField      | URL amigable          |
| description   | TextField      | Descripción           |
| price         | DecimalField   | Precio                |
| image         | ImageField     | Imagen del producto   |
| category      | ForeignKey     | Categoría             |
| stock         | PositiveInt    | Cantidad disponible   |
| is_active     | BooleanField   | Activo/Inactivo       |
| is_featured   | BooleanField   | Producto destacado    |

#### Study (apps.research)
| Campo       | Tipo          | Descripción                |
|-------------|---------------|----------------------------|
| title       | CharField     | Título del estudio         |
| slug        | SlugField     | URL amigable               |
| abstract    | TextField     | Resumen                    |
| content     | TextField     | Contenido completo         |
| document    | FileField     | Documento PDF              |
| project     | ForeignKey    | Proyecto de investigación  |
| author      | ForeignKey    | Autor (User)               |
| is_published| BooleanField  | Publicado/Borrador         |

#### Order (apps.shop)
| Campo    | Tipo          | Descripción          |
|----------|---------------|----------------------|
| user     | ForeignKey    | Cliente              |
| status   | CharField     | Estado de la orden   |
| total    | DecimalField  | Total de la orden    |
| address  | TextField     | Dirección de envío   |

---

## 4. Diseño UI/UX

### 4.1 Paleta de colores
| Nombre          | Código Hex | Uso                     |
|-----------------|-----------|-------------------------|
| Verde oscuro    | #2d5016   | Navbar, headers          |
| Verde principal | #3a7d44   | Botones, enlaces         |
| Verde claro     | #69b578   | Acentos, iconos          |
| Tierra          | #8b6914   | Badges, detalles         |
| Crema           | #f5f1e8   | Fondo general            |
| Blanco          | #ffffff   | Cards, contenido         |
| Oscuro          | #1a1a2e   | Footer, textos           |

### 4.2 Tipografía
- **Encabezados**: Playfair Display (serif, elegante)
- **Cuerpo**: Inter (sans-serif, legible)

### 4.3 Principios de diseño
- Diseño responsive con Bootstrap 5
- Iconos de Bootstrap Icons
- Cards con sombra y hover para interactividad
- Navegación clara con breadcrumbs
- Mensajes de feedback para cada acción del usuario

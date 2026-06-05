# Micogranja Seshi - Sistema Web

Sistema web completo para la Micogranja Seshi: investigación, cultivo y comercialización de hongos comestibles y medicinales.

## Tecnologías

- **Backend:** Node.js + Express 4
- **Base de datos:** SQLite (better-sqlite3)
- **Frontend:** HTML5 + CSS3 + JavaScript (SPA vanilla con ES Modules)
- **UI:** Bootstrap 5.3 + Bootstrap Icons
- **Auth:** JWT (jsonwebtoken) + bcryptjs
- **i18n:** Sistema bilingüe Español/Inglés en cliente

## Requisitos

- [Node.js](https://nodejs.org/) v18 o superior

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Poblar base de datos con datos de demostración
npm run seed

# 3. Iniciar servidor
npm start
```

El servidor inicia en **http://localhost:3000**

## Usuarios de demostración

| Usuario | Contraseña | Rol |
|---------|-----------|-----|
| admin | admin1234 | Administrador |
| dra.martinez | researcher1 | Investigador |
| dr.lopez | researcher1 | Investigador |
| cliente1 | client1234 | Cliente |

## Estructura del Proyecto

```
├── server.js              # Servidor Express principal
├── config/database.js     # Configuración SQLite + creación de tablas
├── middleware/auth.js      # Autenticación JWT
├── routes/                # API REST endpoints
│   ├── auth.js            # /api/auth (login, registro, perfil)
│   ├── shop.js            # /api/shop (productos, categorías, órdenes)
│   ├── research.js        # /api/research (estudios, proyectos)
│   ├── cultivation.js     # /api/cultivation (guías, métodos)
│   ├── blog.js            # /api/blog (artículos, categorías, tags)
│   └── contact.js         # /api/contact (mensajes)
├── public/                # Frontend SPA
│   ├── index.html         # Shell de la aplicación
│   ├── css/styles.css     # Estilos personalizados
│   └── js/
│       ├── app.js         # Router SPA + estado global
│       ├── api.js         # Cliente HTTP para la API
│       ├── i18n.js        # Sistema de traducción ES/EN
│       └── pages/         # Módulos de página
│           ├── home.js
│           ├── about.js
│           ├── research.js
│           ├── shop.js
│           ├── cart.js
│           ├── cultivation.js
│           ├── blog.js
│           ├── contact.js
│           ├── auth.js
│           └── admin.js
├── seed.js                # Datos de demostración
├── package.json
└── .env                   # Variables de entorno
```

## Módulos

1. **Investigación** - Estudios científicos y proyectos de investigación
2. **Tienda** - Catálogo de productos con carrito y órdenes
3. **Cultivo** - Guías técnicas con métodos y niveles de dificultad
4. **Blog** - Artículos con categorías y etiquetas
5. **Contacto** - Formulario de contacto
6. **Auth** - Registro, login, perfil con avatar
7. **Admin** - Panel de administración para gestión de contenido

# Documento de Requerimientos – Micogranja Seshi

## 1. Requerimientos Funcionales

### RF-01: Módulo de Inicio
- El sistema debe mostrar una página de inicio con presentación de la empresa.
- Debe incluir accesos rápidos a los módulos principales.
- Debe mostrar las últimas investigaciones, productos destacados y artículos recientes.

### RF-02: Módulo de Investigación
- El sistema debe permitir la publicación de estudios científicos.
- Debe gestionar proyectos de investigación con investigadores asignados.
- Debe permitir la descarga de documentos PDF.
- Los perfiles de investigadores deben ser visibles.

### RF-03: Módulo de Tienda
- El sistema debe listar productos con categorías y búsqueda.
- Debe implementar un carrito de compras basado en sesión.
- Debe permitir la gestión de inventario (stock).
- Debe procesar órdenes de compra con dirección de envío.
- Debe mostrar historial de órdenes por usuario.

### RF-04: Módulo de Cultivo
- El sistema debe publicar guías técnicas de cultivo.
- Debe categorizar guías por método y nivel de dificultad.
- Debe mostrar autor y fecha de publicación.

### RF-05: Módulo de Artículos/Blog
- El sistema debe permitir la publicación de artículos científicos.
- Debe soportar categorías y etiquetas.
- Debe incluir buscador interno.
- Debe mostrar artículos relacionados.

### RF-06: Módulo de Usuarios
- El sistema debe permitir registro con roles: Administrador, Investigador, Cliente.
- Debe implementar login/logout seguro.
- Debe permitir edición de perfil con foto.

### RF-07: Módulo de Contacto
- El sistema debe mostrar un formulario de contacto.
- Debe almacenar los mensajes en la base de datos.
- Debe mostrar información de contacto de la empresa.

### RF-08: Multilenguaje
- El sistema debe soportar español (principal) e inglés.
- Debe incluir selector de idioma visible en la navegación.
- La interfaz, contenido y mensajes de error deben ser traducibles.

---

## 2. Requerimientos No Funcionales

### RNF-01: Rendimiento
- Las páginas deben cargar en menos de 3 segundos.
- Las consultas a la base de datos deben estar optimizadas con `select_related` y `prefetch_related`.

### RNF-02: Seguridad
- Protección CSRF en todos los formularios.
- Validación de datos en frontend y backend.
- Contraseñas almacenadas con hash seguro (Django default: PBKDF2).
- Protección contra XSS mediante escape automático de templates Django.
- Middleware de seguridad activado (XFrameOptions, etc.).

### RNF-03: Usabilidad
- Diseño responsive para móviles, tablets y escritorio.
- Navegación intuitiva con iconos y labels claros.
- Mensajes de error amigables para el usuario.

### RNF-04: Mantenibilidad
- Código modular organizado en apps Django independientes.
- Arquitectura MTV (Model-Template-View).
- Bajo acoplamiento entre módulos.
- Código documentado y con nombres descriptivos.

### RNF-05: Escalabilidad
- SQLite para desarrollo, PostgreSQL para producción.
- Estructura preparada para añadir nuevos módulos.
- Configuración por variables de entorno.

### RNF-06: SEO
- Meta descriptions en todas las páginas.
- URLs amigables con slugs.
- Estructura semántica HTML5.

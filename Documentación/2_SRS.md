# Especificación de Requerimientos de Software (SRS) – Micogranja Seshi

## 1. Introducción

### 1.1 Propósito
Este documento describe los requerimientos del sistema web de Micogranja Seshi, una plataforma para investigación, cultivo y venta de hongos comestibles y medicinales.

### 1.2 Alcance
El sistema incluye módulos de inicio, investigación, tienda, cultivo, blog, usuarios y contacto, con soporte multilenguaje (español/inglés).

### 1.3 Usuarios del sistema
| Rol           | Descripción                                          |
|---------------|------------------------------------------------------|
| Administrador | Gestión completa del sistema vía panel admin          |
| Investigador  | Publicación de estudios, guías y artículos            |
| Cliente       | Navegación, compra de productos, lectura de contenido |
| Visitante     | Navegación pública sin registro                       |

---

## 2. Casos de Uso

### CU-01: Registro de usuario
- **Actor**: Visitante
- **Precondición**: No tener cuenta activa
- **Flujo principal**:
  1. El visitante accede al formulario de registro
  2. Completa nombre, email, usuario, contraseña y tipo de cuenta
  3. El sistema valida los datos
  4. Se crea la cuenta y se inicia sesión automáticamente
- **Postcondición**: Usuario registrado con rol asignado

### CU-02: Inicio de sesión
- **Actor**: Usuario registrado
- **Flujo principal**:
  1. El usuario ingresa credenciales
  2. El sistema valida y autentica
  3. Se redirige al inicio
- **Flujo alternativo**: Credenciales inválidas → mensaje de error

### CU-03: Agregar producto al carrito
- **Actor**: Visitante/Cliente
- **Precondición**: Producto disponible (stock > 0)
- **Flujo principal**:
  1. El usuario ve el detalle del producto
  2. Presiona "Agregar al carrito"
  3. El producto se añade a la sesión
  4. Se muestra confirmación
- **Flujo alternativo**: Sin stock → mensaje "El producto no está disponible"

### CU-04: Realizar compra
- **Actor**: Cliente autenticado
- **Precondición**: Carrito con productos, sesión activa
- **Flujo principal**:
  1. El cliente accede al checkout
  2. Ingresa dirección de envío
  3. Confirma la orden
  4. El sistema crea la orden, reduce stock, limpia carrito
  5. Se muestra confirmación con detalle

### CU-05: Publicar estudio científico
- **Actor**: Administrador (vía panel admin)
- **Flujo principal**:
  1. Accede al admin de Django
  2. Crea nuevo estudio con título, resumen, contenido, autor, proyecto
  3. Marca como publicado
  4. El estudio aparece en la sección pública

### CU-06: Enviar mensaje de contacto
- **Actor**: Visitante/Usuario
- **Flujo principal**:
  1. Completa el formulario con nombre, email, asunto y mensaje
  2. El sistema valida y almacena
  3. Se muestra mensaje de confirmación

---

## 3. Historias de Usuario

### HU-01
**Como** visitante, **quiero** registrarme en el sistema **para** acceder a funcionalidades de compra y perfil.

### HU-02
**Como** cliente, **quiero** agregar productos al carrito **para** realizar compras de micelio y kits de cultivo.

### HU-03
**Como** investigador, **quiero** ver estudios científicos publicados **para** consultar información sobre micología.

### HU-04
**Como** usuario, **quiero** cambiar el idioma del sitio **para** navegar en mi idioma preferido.

### HU-05
**Como** visitante, **quiero** leer guías de cultivo **para** aprender técnicas de producción de hongos.

### HU-06
**Como** cliente, **quiero** ver mi historial de órdenes **para** hacer seguimiento de mis compras.

### HU-07
**Como** administrador, **quiero** gestionar productos desde el panel admin **para** actualizar inventario y precios.

---

## 4. Diagrama de Casos de Uso (Descripción textual UML)

```
┌─────────────────────────────────────────────────────────────────┐
│                      Sistema Micogranja Seshi                    │
│                                                                  │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│   │  Registrarse  │    │ Iniciar      │    │  Editar      │      │
│   │               │    │ Sesión       │    │  Perfil      │      │
│   └──────┬───────┘    └──────┬───────┘    └──────┬───────┘      │
│          │                   │                   │               │
│   ┌──────┴───────┐    ┌──────┴───────┐    ┌──────┴───────┐      │
│   │  Ver          │    │  Agregar al  │    │  Realizar    │      │
│   │  Productos    │    │  Carrito     │    │  Compra      │      │
│   └──────┬───────┘    └──────┬───────┘    └──────┬───────┘      │
│          │                   │                   │               │
│   ┌──────┴───────┐    ┌──────┴───────┐    ┌──────┴───────┐      │
│   │  Ver          │    │  Leer        │    │  Enviar      │      │
│   │  Estudios     │    │  Artículos   │    │  Contacto    │      │
│   └──────────────┘    └──────────────┘    └──────────────┘      │
│                                                                  │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐      │
│   │  Ver Guías   │    │  Cambiar     │    │  Gestionar   │      │
│   │  Cultivo     │    │  Idioma      │    │  (Admin)     │      │
│   └──────────────┘    └──────────────┘    └──────────────┘      │
└─────────────────────────────────────────────────────────────────┘

Actores:
  ○ Visitante ──→ Registrarse, Ver Productos, Ver Estudios, Leer Artículos,
                   Ver Guías, Enviar Contacto, Cambiar Idioma
  ○ Cliente   ──→ Todos los del Visitante + Iniciar Sesión, Editar Perfil,
                   Agregar al Carrito, Realizar Compra
  ○ Investigador ──→ Todos los del Cliente
  ○ Administrador ──→ Todos + Gestionar (Admin)
```

---

## 5. Diagrama Entidad-Relación (Descripción textual)

```
User ─────────┬──< Study
              ├──< Guide
              ├──< Article
              └──< Order ───< OrderItem >── Product ──> Category

ResearchProject >──< User (researchers M2M)
ResearchProject ──< Study

Article >──< Tag (M2M)
Article ──> ArticleCategory

Guide ──> CultivationMethod

ContactMessage (independiente)
```

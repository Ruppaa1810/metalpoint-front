# MetalPoint - Tienda online

Front de una tienda online de hierros y productos metalúrgicos. Proyecto final de **Programación III** (Tecnicatura en Análisis y Desarrollo de Software).

- **Tienda:** https://metalpoint-front.vercel.app
- **API:** https://metalpoint-api.onrender.com/api
- **Repositorio de la API:** https://github.com/Ruppaa1810/mi-api

> La API está en el plan gratuito de Render: si pasó un rato sin uso, la primera carga puede tardar alrededor de un minuto.

## Tecnologías

- Angular 21
- PrimeNG 21 y PrimeIcons
- Tailwind CSS 4

## Funcionalidades

**Cliente**
- Catálogo con búsqueda, filtros, orden y paginación
- Detalle del producto
- Carrito (se guarda en el navegador)
- Registro e inicio de sesión
- Checkout con pago simulado: tarjeta, transferencia o efectivo
- Mis pedidos, con el estado y el detalle de cada compra
- Mi perfil, con la dirección de envío predeterminada

**Administrador**
- Dashboard con pedidos pendientes, productos agotados, usuarios nuevos y alerta de stock bajo
- Alta, modificación y baja de productos, categorías y marcas
- Gestión de pedidos: filtros, detalle y cambio de estado
- Listado de usuarios con su rol

## Instalación

```bash
git clone https://github.com/Ruppaa1810/metalpoint-front.git
cd metalpoint-front
npm install
ng serve
```

La tienda queda en `http://localhost:4200`. La URL de la API se cambia en `src/environments/environment.development.ts`.

## Estructura

```
src/app/
├── core/        guards, interceptor, layouts, modelos y servicios que usa toda la app
├── features/    una carpeta por funcionalidad (admin, auth, carrito, catalogo, home, pedidos, perfil)
└── shared/      componentes reutilizables (sidebar, page-header, producto-card, pedido-detalle)
```

## Pago simulado

Cualquier tarjeta de 16 números se aprueba, salvo las que terminan en `0002`, que se rechazan. Transferencia y efectivo dejan el pedido "Pendiente de Pago" y muestran las instrucciones.

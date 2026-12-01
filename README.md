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
- Usuarios: listado con su rol y modificación de sus datos básicos
- Búsqueda de pedidos, productos y clientes desde el dashboard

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

## Imágenes

Las fotos de los productos son de ejemplo y salen de [Wikimedia Commons](https://commons.wikimedia.org). Las ilustraciones de `public/productos` son propias.

| Foto | Autor | Licencia |
|---|---|---|
| [GI Hollow.20161129 070225.jpg](https://commons.wikimedia.org/wiki/File:GI_Hollow.20161129_070225.jpg) | Alex Tun | CC BY-SA 4.0 |
| [Flexible Flap Disc D100mm.jpg](https://commons.wikimedia.org/wiki/File:Flexible_Flap_Disc_D100mm.jpg) | Baihongbin | CC BY-SA 4.0 |
| [Types of welding electrode.jpg](https://commons.wikimedia.org/wiki/File:Types_of_welding_electrode.jpg) | Ghasemimoshref | CC BY-SA 4.0 |
| [Steel pipe.jpg](https://commons.wikimedia.org/wiki/File:Steel_pipe.jpg) | Sắt Thép Biên Hòa | CC BY-SA 4.0 |
| [Otrep-5.jpg](https://commons.wikimedia.org/wiki/File:Otrep-5.jpg) | Cal.on | CC BY-SA 3.0 |
| [A bunch of rebar up close.jpg](https://commons.wikimedia.org/wiki/File:A_bunch_of_rebar_up_close.jpg) | W.carter | CC BY-SA 4.0 |
| [A bunch of rebar.jpg](https://commons.wikimedia.org/wiki/File:A_bunch_of_rebar.jpg) | W.carter | CC BY-SA 4.0 |
| [Winkelschleifer Trennscheibe Metall.jpg](https://commons.wikimedia.org/wiki/File:Winkelschleifer_Trennscheibe_Metall.jpg) | Ralf Pfeifer | CC BY-SA 4.0 |
| [Cutter disc(saw).jpg](https://commons.wikimedia.org/wiki/File:Cutter_disc%28saw%29.jpg) | Shubham | CC BY-SA 3.0 |
| [Klingspor SMT324 flap disc 1.jpg](https://commons.wikimedia.org/wiki/File:Klingspor_SMT324_flap_disc_1.jpg) | Scieramy | CC BY-SA 4.0 |
| [Staalbostels Roterend.JPG](https://commons.wikimedia.org/wiki/File:Staalbostels_Roterend.JPG) | Martink | Public domain |
| [Wet n Dry Paper.jpg](https://commons.wikimedia.org/wiki/File:Wet_n_Dry_Paper.jpg) | Luke Milburn | CC BY 2.0 |
| [KWO Elektroden für Verbindungsschweißen.jpg](https://commons.wikimedia.org/wiki/File:KWO_Elektroden_f%C3%BCr_Verbindungsschwei%C3%9Fen.jpg) | Resigator | CC BY-SA 4.0 |
| [Wire electrode CRAFTOMAT 0.6 mm for welding.jpg](https://commons.wikimedia.org/wiki/File:Wire_electrode_CRAFTOMAT_0.6_mm_for_welding.jpg) | Kychot | CC BY-SA 4.0 |
| [Aa arcweldinghelmet 00.jpg](https://commons.wikimedia.org/wiki/File:Aa_arcweldinghelmet_00.jpg) | Anthony Appleyard (talk) | Public domain |
| [Gloves DSC 1987.jpg](https://commons.wikimedia.org/wiki/File:Gloves_DSC_1987.jpg) | el cajon yacht club | CC BY 2.0 |
| [Welding mask.jpg](https://commons.wikimedia.org/wiki/File:Welding_mask.jpg) | Santeri Viinamäki | CC BY-SA 4.0 |
| [New bars and finished window frame (4c4a5f98-109a-44cd-a6d6-78abe8d6d8d2).jpg](https://commons.wikimedia.org/wiki/File:New_bars_and_finished_window_frame_%284c4a5f98-109a-44cd-a6d6-78abe8d6d8d2%29.jpg) | NPS | Public domain |
| [Galvanized surface.jpg](https://commons.wikimedia.org/wiki/File:Galvanized_surface.jpg) | The original uploader was Splarka at English Wikipedia. | Public domain |
| [Clay - Preview - Corrugated Iron 02 (Jandre van Heerden via Poly Haven).webp](https://commons.wikimedia.org/wiki/File:Clay_-_Preview_-_Corrugated_Iron_02_%28Jandre_van_Heerden_via_Poly_Haven%29.webp) | Jandre van Heerden (https://polyhaven.com/all?a=Jandre%20van%20Heerden) | CC0 |
| [Gerinda tangan.jpg](https://commons.wikimedia.org/wiki/File:Gerinda_tangan.jpg) | Sjv30 | CC BY-SA 4.0 |
| [Ridgid R1000 unloaded.jpg](https://commons.wikimedia.org/wiki/File:Ridgid_R1000_unloaded.jpg) | National Institute for Occupational Safety and Health | Public domain |
| [Soldadora inverter Lüsqtoff Iron-140 (1).jpg](https://commons.wikimedia.org/wiki/File:Soldadora_inverter_L%C3%BCsqtoff_Iron-140_%281%29.jpg) | Just a Man | CC BY 4.0 |
| [Svařeč.jpg](https://commons.wikimedia.org/wiki/File:Sva%C5%99e%C4%8D.jpg) | Vitekdostal | CC BY-SA 4.0 |
| [מקדחה BOSCH 700 W.jpg](https://commons.wikimedia.org/wiki/File:%D7%9E%D7%A7%D7%93%D7%97%D7%94_BOSCH_700_W.jpg) | אברהם שלמה אופנבכר | CC BY-SA 4.0 |

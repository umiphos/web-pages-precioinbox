# Natural Beauty Green — propuesta web v0.1

Proyecto independiente Next.js (App Router) + Tailwind CSS 3 + componentes fuente con el patrón de shadcn/ui (Button, Card, Accordion; Radix y CVA). No es un sitio publicado ni aprobado para uso comercial.

## Arrancar

Node.js 20.9+ (preferible Node 22 LTS).

```sh
npm install
npm run dev
```
Abrir http://localhost:3000.

## Compilar

```sh
npm run build
```
La configuración exporta HTML estático a `out/`. Servir esa carpeta con un hosting estático. No usar `next start` con exportación estática.

## Páginas

- `/` — inicio editorial.
- `/productos/` — catálogo pequeño, filtros y búsqueda.
- `/productos/jabones-artesanales/` y `/productos/romero/` — fichas individuales.
- `/servicios/` — servicios jurídicos, publicidad, redes y Diario de Colima.
- `/tratamientos/` — categorías de belleza y bienestar, preguntas frecuentes.
- `/nosotros/` — perfil profesional.
- `/contacto/` — prepara mensajes para WhatsApp; sin almacenamiento ni backend.

## Personalización

`lib/site.js`: datos, productos, servicios, tratamientos, número y enlaces. `app/globals.css`: variables HSL, identidad y tipografías; `tailwind.config.js`: extensiones del tema. `public/images/`: recortes del material facilitado por el usuario. No se usan CDN de imágenes ni fuentes remotas. Los componentes UI se mantienen en `components/ui/`. `components.json` deja preparada la convención shadcn/ui; no se ejecutó su CLI en este entorno.

## Pendientes antes de publicar

- Confirmar autorización para utilizar las imágenes y el retrato, así como que representan fielmente a la clienta. Solicitar logo y fotos originales de producto sin texto promocional para sustituir los recortes.
- Confirmar horarios, ubicación, enlaces de redes, relación profesional con Diario de Colima, credenciales y alcance de servicios, precios y existencias. No se han inventado especialidades o certificaciones.
- Se ha omitido la publicidad de suplementos, CBD, velas óticas y afirmaciones de curación, adelgazamiento y resultados garantizados. Revisar ingredientes, seguridad, etiquetado, evidencia y requisitos sanitarios/publicitarios aplicables con la clienta y profesionales competentes antes de ampliar catálogo y tratamientos.
- El contacto utiliza el número que figura en los anuncios. Confirmar número y autorización antes de publicar. Verificar aviso de privacidad y condiciones aplicables; el formulario no recopila ni almacena datos en un servidor.
- El prototipo tiene `robots: { index: false, follow: false }` para evitar indexación accidental. Cambiarlo al aprobar el sitio y completar metadatos/URL definitiva.
- La instalación y build requieren dependencias npm. No se ha probado una instalación completa en este entorno aislado.

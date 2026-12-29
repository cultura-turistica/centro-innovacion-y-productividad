# Reglas de Documentación Interna del CIP Cultura T

Estándar oficial para crear, nombrar, firmar, almacenar y publicar documentos institucionales del **Centro de Innovación y Productividad — CIP Cultura T** (`CULTURA T S.A.S.`, NIT `901.144.063-0`) en `https://cip.cultura-t.com/centro-conocimiento/documentacion`.

Este documento complementa las reglas generales de `ARCHITECTURE_RULES.md` y permanece versionado en Git para garantizar trazabilidad entre vigencias.

---

## 1. Arquitectura del Centro de Pensamiento

El portal `/centro-conocimiento` expone **exactamente tres secciones principales**:

1. **Proyectos** (`/centro-conocimiento/proyectos`): mapa territorial y fichas técnicas de proyectos I+D+i ejecutados.
2. **Publicaciones** (`/centro-conocimiento#publicaciones`): libros editoriales con ISBN y obras científicas en acceso abierto.
3. **Documentación interna** (`/centro-conocimiento/documentacion`): vista única con pantalla dividida (índice/buscador lateral fijo + contenido jerarquizado):
   - **Documentos rectores** (arriba): manuales, controles documentales, informes de vigilancia y registros de mejora continua.
   - **Circulares internas** (abajo): agrupadas por año en orden descendente (el último año siempre primero).

No agregar paneles de cronograma redundantes ni tarjetas explayadas con viñetas repetitivas.

---

## 2. Estructura física de carpetas y `.gitignore`

Todo documento aprobado y firmado se almacena dentro de `/public/assets/documentacion/<año>/`:

```text
public/assets/documentacion/
└── 2026/
    ├── manual-procesos-procedimientos-man-op-001-v2.pdf
    ├── for-gov-003-historial-versiones-man-op-001.pdf
    ├── for-cip-008-vigilancia-tecnologica-2026.pdf
    └── for-cip-010-lecciones-aprendidas-2024-2026.pdf
```

- La regla global `*.pdf` en `.gitignore` bloquea PDFs sueltos por defecto.
- La excepción `!public/assets/documentacion/**/*.pdf` habilita **únicamente** los documentos oficiales publicados en subcarpetas anuales.
- No almacenar borradores, archivos `.html` intermedios, vistas previas PNG ni expedientes de evaluación interna dentro de `public/`.
- Los expedientes de trabajo (como `carpeta temporal para evaluación/`) deben permanecer excluidos en `.gitignore`.

---

## 3. Convención estricta de nombres de archivo

Todos los nombres de archivo en `public/assets/documentacion/<año>/` deben usar **minúsculas, `kebab-case`, solo caracteres ASCII (`a-z`, `0-9`, `-`) y extensión `.pdf`**, sin espacios, tildes, ñ ni guiones bajos:

- Patrón validado automáticamente por `tests/documentacion.test.mjs`: `^[a-z0-9-]+\.pdf$`

| Tipo de documento | Patrón obligatorio | Ejemplo válido |
| :--- | :--- | :--- |
| Manual operativo | `manual-<slug>-<codigo>-v<n>.pdf` | `manual-procesos-procedimientos-man-op-001-v2.pdf` |
| Formato o informe controlado | `<codigo>-<slug>-<año-o-periodo>.pdf` | `for-cip-008-vigilancia-tecnologica-2026.pdf` |
| Registro de historial de cambios | `<codigo>-historial-versiones-<codigo-padre>.pdf` | `for-gov-003-historial-versiones-man-op-001.pdf` |
| Circular interna (cuando se estandarice) | `circular-interna-<consecutivo>-<año>-<slug>.pdf` | `circular-interna-001-2026-cultura-organizacional.pdf` |

---

## 4. Taxonomía de códigos documentales

| Prefijo | Alcance | Custodia |
| :--- | :--- | :--- |
| `MAN-OP-XXX` | Manuales operativos y de procesos | Dirección de Operaciones e Innovación y CIP Cultura T |
| `FOR-GOV-XXX` | Control documental, gobierno y actas | Dirección General |
| `FOR-CIP-XXX` | Vigilancia tecnológica, inteligencia competitiva y lecciones aprendidas | CIP Cultura T · Comité Técnico de I+D+i |
| `CI-<año>-XXX` | Circulares internas numeradas consecutivamente por año | Gerencia General |

---

## 5. Plantilla Maestra Institucional (estándar visual ISO 9001 v2.0)

Todos los documentos nuevos y actualizados que se publiquen en esta sección deben cumplir la Plantilla Maestra v2.0 de CULTURA T S.A.S., basada en principios sobrios de diseño editorial institucional (estándar ISO 9001):

- **Tamaño y márgenes:** papel Carta vertical (`215,9 × 279,4 mm`), portada y cartas con `25 mm` (superior, inferior e izquierdo) y `20 mm` (derecho); páginas internas con encabezado ISO 9001 dentro del flujo (`13 mm` superior, `15,5 mm` inferior, `25 mm` izquierdo y `20 mm` derecho). Páginas horizontales (diagramas): `10,5 mm` superior, `13,5 mm` inferior y `20 mm` laterales.
- **Encabezado de control documental ISO 9001:** en páginas internas (y página única en formatos de control como `FOR-GOV-003`), tabla de 3 columnas sin colores ni fondos, bordes `0,5 pt` negros y todo contenido centrado horizontal y verticalmente: logotipo `CULTURA T S.A.S.` a la izquierda, entidad y nombre oficial del documento al centro, y cuatro filas a la derecha (`Código`, `Versión`, `Fecha` y `Página X de Y`). Se prohíbe el encabezado tipo línea web.
- **Cero separadores debajo de títulos:** ningún título principal, subtítulo o portada lleva línea inferior, barra decorativa ni subrayado. La jerarquía se construye únicamente mediante tamaño, peso, numeración decimal y espacio en blanco.
- **Tablas institucionales sobrias:** fondo blanco puro (`#FFFFFF`), bordes `0,5 pt` en negro (`#000000`), títulos de columna en negro sobre fondo blanco (centrados y en negrita) y celdas de datos en peso regular (`400`, **sin negritas de refuerzo**, sin colores ni filas alternas sombreadas).
- **Cero recuadros de énfasis:** no usar cajas sombreadas, notas con borde superior/lateral de color, tiras de KPI ni etiquetas de adorno. Toda nota o aclaración va como párrafo normal justificado.
- **Tipografía y alineación:** `Calibri` (respaldada con `Carlito` embebida) en todo el documento y strictly negro (`#000000`). Todo párrafo, ítem de lista y celda descriptiva va **justificado a ambos lados sin palabras partidas** (`hyphens: none`, códigos `FOR-XXX`, `MAN-OP-001`, rangos de años y porcentajes protegidos contra saltos de línea). Las columnas cortas de código, paso, fecha, estado, nivel o retención se centran.
- **Pie de página:** una sola línea discreta (`7,7 pt`) **sin línea separadora**, sobre la barra institucional inferior de 4 colores (`#0D276A`, `#68A2EA`, `#BE3034`, `#F5D34F`). Los arcos superiores de marca se reservan a portadas, cartas y circulares.
- **Diagramas técnicos:** fondo blanco, trazos negros limpios y legibles, sin rellenos oscuros decorativos ni gradientes.
- **Redacción:** síntesis ejecutiva, lenguaje claro, títulos y columnas directas sin nombres artificiales ni notas de auditoría interna en documentos públicos.

---

## 6. Protocolo obligatorio de publicación (6 pasos)

**Nunca subir un PDF sin firma ni revisión previa.**

1. **Elaboración del borrador:** redactar y maquetar el documento con la Plantilla Maestra Institucional y alineado con el Plan Estratégico de I+D+i vigente (`2026–2029`, Acta Nº 10).
2. **Verificación visual:** renderizar cada página del PDF a imagen y comprobar ausencia de desbordes, colisiones con el pie de página o páginas en blanco.
3. **Revisión y firma en Escritorio:** entregar el PDF en `Desktop/CIP/Documentos_Adicionales_2026/` para aprobación y firma de la Gerencia General (o la instancia competente).
4. **Incorporación al repositorio:** copiar el PDF firmado (verificando coincidencia `SHA-256` y número real de páginas con `pdfinfo`) dentro de `public/assets/documentacion/<año>/` respetando la convención `kebab-case`.
5. **Actualización de registro:** añadir o actualizar la entrada en `src/data/centro-conocimiento/documentacionData.js` (`documentosCIP` o `circularesCIP`) con `id`, `codigo`, `titulo`, `version`, `vigencia`, `paginas`, `ano`, `fecha`, `fechaLegible`, `updatedAt`, `estado`, `dependencia`, `resumen` y `pdfUrl`. Cuando se reforme un manual, actualizar también su historial independiente (`FOR-GOV-003`).
6. **Pruebas, compilación y despliegue:** ejecutar `pnpm test`, `pnpm build` y `pnpx modern-web-guidance@latest legacy-scan src --json`. Confirmar que las pruebas validan el nuevo PDF y realizar `git push` / `pnpm run deploy` únicamente con autorización explícita.

---

## 7. Regla para circulares internas (política de emisión electrónica trazable)

Las circulares internas se incorporan en el arreglo `circularesCIP` de `src/data/centro-conocimiento/documentacionData.js` una vez estandarizadas bajo la Plantilla Maestra v2.0:

- **Sin datos personales:** se emiten y aprueban exclusivamente por rol institucional (p. ej., *Gerencia General y Representación Legal — CULTURA T S.A.S.*, *Dirección del CIP CULTURA T*, *Dirección de Proyectos y Alianzas — CULTURA T S.A.S.*), **sin nombres propios de personas, teléfonos personales ni correos personales**. El único canal institucional de contacto es `admin@cultura-t.com`.
- **Alcance legal:** conforme al numeral 3 de la Circular Interna No. 001-2026, la Ley 527 de 1999 y el Decreto 2364 de 2012, las circulares y constancias internas no requieren firma autógrafa. Esta política **no** afirma que GitHub reemplace una firma ni sustituye la firma autógrafa o certificada cuando la ley o los estatutos la exijan.
- **Estampa de tiempo y trazabilidad verificable:** cada circular incorpora una estampa de tiempo oficial en hora legal de Colombia (`UTC-5`), un hash `SHA-256` determinista de emisión, etiqueta/release anotada en GitHub (`CI-AAAA-XXX`) y registro del hash `SHA-256` binario del archivo PDF en `public/assets/documentacion/<año>/integridad-circulares-<año>.json`.
- **Caché del portal:** los enlaces de descarga de `DocumentacionClient.jsx` incluyen el parámetro de versión `?v=<revision>` para garantizar que el navegador siempre sirva la edición más reciente publicada en producción.

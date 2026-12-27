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

## 5. Plantilla Maestra Institucional (estándar visual de PDFs)

Todos los documentos nuevos que se publiquen en esta sección deben cumplir la Plantilla Maestra de CULTURA T S.A.S.:

- **Tamaño y márgenes:** papel Carta vertical (`215,9 × 279,4 mm`), márgenes fijos de `25 mm` (superior, inferior e izquierdo) y `20 mm` (derecho). Páginas horizontales (diagramas): `20 mm` en los cuatro lados.
- **Tipografía:** `Calibri` (respaldada con `Carlito` embebida) en cuerpo (`10 pt`) y tablas; `Poppins` únicamente para el título principal de portada.
- **Color de texto:** estrictamente negro (`#000000`) o blanco (`#FFFFFF`) sobre cabeceras institucionales (`#0D276A`). Encabezados y pies de página de `8,5 pt` en gris neutro (`#4B5563`).
- **Paleta institucional oficial:** azul marino `#0D276A`, celeste `#68A2EA`, rojo `#BE3034` y amarillo `#F5D34F` (los tres últimos reservados a arcos, barra inferior y detalles gráficos de marca).
- **Redacción:** síntesis ejecutiva, lenguaje claro y sin repeticiones ni notas de auditoría interna en documentos públicos.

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

## 7. Regla para circulares internas

Las circulares internas se incorporan en el arreglo `circularesCIP` de `src/data/centro-conocimiento/documentacionData.js` **solo cuando estén estandarizadas con la Plantilla Maestra y firmadas**. Mientras tanto, la sección **Circulares internas** permanece visible en `/centro-conocimiento/documentacion` con un aviso sobrio de estado y sin enlaces a borradores.

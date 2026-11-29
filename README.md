# Revista digital · Guía de edición

Sitio estático (HTML + CSS + JS puro). No necesita instalar nada: abre `index.html` en el navegador.

```
/index.html      → TODOS los textos e imágenes (aquí trabajas casi siempre)
/css/styles.css  → colores, tipografías y diseño
/js/main.js      → interactividad (no hace falta tocarlo)
/img/            → fotos: portada/, autores/, galeria/
```

Todo texto de relleno está **entre corchetes y en MAYÚSCULAS**. Usa **Ctrl+F → `[`** para encontrar lo que falta por llenar. Cuando termines, no debería quedar ningún `[`.

---

## 1. Qué editar y dónde

| Quiero cambiar…                         | Archivo          | Busca (Ctrl+F)                                   |
|-----------------------------------------|------------------|--------------------------------------------------|
| Nombre de la revista (todas partes)     | index.html       | `[NOMBRE DE LA REVISTA]` (aparece varias veces)  |
| Portada: eslogan, titulares, edición    | index.html       | `01 · PORTADA`                                   |
| Carta editorial                         | index.html       | `CARTA EDITORIAL`                                |
| Tarjetas de autores                     | index.html       | `03 · CONOCIENDO A LOS AUTORES`                  |
| Nombre del equipo, lema, valores, roles | index.html       | `04 · NUESTRO ADN COLABORATIVO`                  |
| Artículo central                        | index.html       | `05 · LIDERAZGO QUE TRANSFORMA`                  |
| Cortometraje (ficha, sinopsis, video)   | index.html       | `06 · ¡LUCES, CÁMARA`                            |
| Galería de fotos                        | index.html       | `07 · DETRÁS DE CÁMARAS`                         |
| Ejemplos de los 7 hábitos               | index.html       | `08 · LOS SIETE HÁBITOS`                         |
| Entrevistas cruzadas                    | index.html       | `09 · VOCES DEL EQUIPO`                          |
| Reflexiones personales                  | index.html       | `10 · MI ANTES Y MI DESPUÉS`                     |
| Reflexión IA y declaración de uso       | index.html       | `11 · LIDERAZGO E IA`                            |
| Frase final y créditos                  | index.html       | `12 · NUESTRO LEGADO`                            |
| Colores de toda la revista              | css/styles.css   | `:root` (primeras líneas)                        |
| Tipografías                             | css/styles.css   | `--font-title` / `--font-body`                   |

> Edita solo el **texto** entre etiquetas. Ej.: en `<h3 class="author__name">[NOMBRE COMPLETO 1]</h3>` cambia solo `[NOMBRE COMPLETO 1]`.

---

## 2. Fotos

La página ya apunta a estos archivos. **Solo coloca la foto con ese nombre exacto** en su carpeta y aparece sola. Mientras no exista, se ve un recuadro de color "Foto aquí".

| Archivo                               | Dónde aparece                       | Formato sugerido      |
|---------------------------------------|-------------------------------------|-----------------------|
| `img/portada/portada.jpg`             | Fondo de la portada                 | Horizontal, ≥1600 px  |
| `img/portada/logo.png`                | Logo del equipo (sección 04)        | Cuadrado              |
| `img/portada/infografia.jpg`          | Infografía (sección 04)             | Horizontal 16:9       |
| `img/portada/articulo.jpg`            | Imagen del artículo (sección 05)    | Horizontal 16:9       |
| `img/autores/integrante1.jpg` … `4`   | Autores (03) y Reflexiones (10)     | Vertical 4:5          |
| `img/galeria/foto1.jpg` … `foto9.jpg` | Detrás de cámaras (07)              | Cualquiera            |

Reglas para evitar problemas (sobre todo en GitHub Pages):
- Nombres en **minúsculas**, sin espacios, tildes ni ñ. `Foto1.JPG` ≠ `foto1.jpg` en GitHub.
- Si tu foto es `.png` o `.jpeg`, cambia también la extensión en el `src` del HTML.
- Comprime las fotos (menos de ~500 KB cada una) con https://squoosh.app para que la revista cargue rápido.
- Cambia el `alt="[DESCRIPCIÓN…]"` por una descripción real de la foto.
- **Sección 07:** solo fotografías reales del proceso (el enunciado no admite imágenes generadas con IA).

---

## 3. Video de YouTube (sección 06)

1. Sube el cortometraje a YouTube como **No listado**.
2. Copia el enlace, por ejemplo `https://www.youtube.com/watch?v=dQw4w9WgXcQ`.
3. En `index.html` busca `PEGA AQUÍ EL ID DE YOUTUBE` y pon el ID (lo que va después de `v=`):

```html
<div class="video reveal" data-video-id="dQw4w9WgXcQ">
```

(Si pegas el enlace completo también funciona.) Mientras esté vacío se ve el recuadro `[ENLACE DEL CORTOMETRAJE]`; al poner el enlace se reemplaza por el reproductor y aparece el botón "Ver en YouTube".

> ⚠️ Si abres `index.html` con doble clic desde tu computadora, YouTube a veces muestra un error en lugar del video. Es normal: **en GitHub Pages funciona**. Para probar localmente, usa la extensión *Live Server* de VS Code.

---

## 4. Agregar o quitar integrantes y fotos

Cada bloque está marcado con comentarios:

```html
<!-- INTEGRANTE 3 -->
   ...
<!-- FIN INTEGRANTE 3 -->
```

- **Quitar un integrante:** borra desde `<!-- INTEGRANTE N -->` hasta `<!-- FIN INTEGRANTE N -->` en las secciones 03, 04 (roles), 09 y 10.
- **Agregar uno:** copia un bloque completo, pégalo debajo y cambia los números. En las secciones 09 y 10, cambia también los `id` (`voz-5`, `voz-5-btn`, `ref-5`, `ref-5-btn`) y sus `aria-controls` / `aria-labelledby` para que no se repitan.
- **Quitar fotos de la galería:** borra el bloque completo, desde `<!-- FOTO N -->` hasta su `</figure>`. No hace falta tocar CSS ni JS: la cuadrícula se reacomoda y el lightbox cuenta solo las fotos que quedan. No borres solo el `src`, porque entonces se queda el recuadro "Foto aquí". No hace falta renumerar los archivos.
- **Agregar una foto a la galería:** copia un bloque `<!-- FOTO N -->` … `</figure>`, cambia `src`, la etiqueta (`<span class="tag">`) y la descripción. La forma del recuadro se elige con la clase: `media--tall` (vertical), `media--wide` (horizontal) o `media--square`.

El diseño se acomoda solo: 4 columnas en computadora, 2 en tablet y 1 en celular.

---

## 5. Publicar en GitHub Pages

1. Entra a https://github.com y crea un repositorio nuevo (**New**), público, por ejemplo `revista-liderazgo`.
2. Sube los archivos: **Add file → Upload files** y arrastra **el contenido** de la carpeta (`index.html`, `css/`, `js/`, `img/`, `README.md`). `index.html` debe quedar en la raíz del repositorio, no dentro de otra carpeta. Luego **Commit changes**.
   - O por terminal:
     ```bash
     git init
     git add .
     git commit -m "Revista digital"
     git branch -M main
     git remote add origin https://github.com/TU_USUARIO/revista-liderazgo.git
     git push -u origin main
     ```
3. En el repositorio: **Settings → Pages**.
4. En *Build and deployment*: **Source: Deploy from a branch**, **Branch: `main`**, carpeta **`/ (root)`** → **Save**.
5. Espera 1–2 minutos y recarga la página de Settings → Pages. Aparecerá el enlace:
   `https://TU_USUARIO.github.io/revista-liderazgo/`
6. Ese es el enlace para entregar. Cada vez que subas cambios, se actualiza solo en uno o dos minutos.

**Trabajo en equipo:** en Settings → Collaborators puedes invitar a tus compañeros para que también suban cambios.

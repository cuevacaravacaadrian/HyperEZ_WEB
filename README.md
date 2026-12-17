# La web de HyperEZ

La web oficial de [HyperEZ](https://github.com/cuevacaravacaadrian/HyperEZ), el lenguaje de programación que se
escribe en seis idiomas: portada, documentación completa, diccionario de palabras en los seis idiomas, catálogo
de errores, ejemplos, vídeos y la página del autor. Es un sitio estático: no necesita servidor ni base de datos.

## Verla

Hace falta Node.js 20.11 o posterior.

```bash
git clone https://github.com/cuevacaravacaadrian/HyperEZ_WEB.git
cd HyperEZ_WEB
npm install
npm run ver
```

Abre <http://127.0.0.1:4173>. `npm run construir` solo genera la web en `publico/`; también funciona abriendo
`publico/index.html` con doble clic.

Si tu sistema tiene desactivados los efectos de animación, la web se muestra quieta. El botón «Activar las
animaciones» de la portada las enciende y recuerda tu elección.

## Publicarla

Antes de construirla, rellena en `sitio.mjs`:

- `SITIO`: la dirección principal, sin barra al final. Ahora es la de GitHub Pages; cámbiala si compras un dominio.
  Si la web está en varios alojamientos, es la que verán los buscadores.
- `DISCORD`: la invitación al servidor. Mientras esté vacía, el enlace no se muestra.

Hay tres formas:

- **GitHub Pages.** En *Settings → Pages*, elige *GitHub Actions* como origen. Después, en *Actions → publicar*, pulsa
  *Run workflow*. Construye la web, rellena la dirección sola y la publica. Solo se lanza a mano.
- **Vercel.** Importa el repositorio sin tocar ningún ajuste: `vercel.json` ya indica cómo se construye y qué carpeta se
  publica. Se actualiza sola con cada `git push`.
- **Cualquier otro alojamiento.** Ejecuta `npm run construir` y sube el contenido de `publico/`.

## Aparecer en los buscadores

La construcción ya genera todo lo que leen los buscadores:

- Una portada propia en cada idioma (`/`, `/en/`, `/fr/`, `/pt/`, `/it/` y `/de/`), enlazadas entre sí con `hreflang`.
- Título, descripción, dirección canónica, imagen para compartir y datos estructurados de Schema.org en cada página.
- `sitemap.xml`, `robots.txt`, `novedades.xml` (Atom), `buscador.xml` (OpenSearch) y `manifiesto.webmanifest`.
- `llms.txt` y `llms-full.txt`, para los asistentes de inteligencia artificial.

Con la web ya publicada:

1. Da de alta la dirección en [Google Search Console](https://search.google.com/search-console) y en
   [Bing Webmaster Tools](https://www.bing.com/webmasters). Copia el código de verificación de cada uno en
   `VERIFICACION`, dentro de `sitio.mjs`, y vuelve a construir y a subir la web.
2. Envía `sitemap.xml` desde los dos paneles.
3. Ejecuta `npm run avisar` tras cada cambio: avisa a Bing, Yandex y otros buscadores con IndexNow. Google no usa ese
   sistema.
4. Enlaza la web desde el repositorio, el servidor de Discord y los perfiles del proyecto. Los enlaces de otras
   páginas son lo que más ayuda a subir puestos.

## De dónde sale cada cosa

| Contenido | Origen |
|---|---|
| Documentación | `docs/`, `CHANGELOG.md` y los demás `.md` del repositorio |
| Biblioteca estándar | `docs/biblioteca/`, generada con `hez doc` |
| Diccionario y errores | `idiomas/*.toml` |
| Ejemplos | `ejemplos/` |
| Portada en los seis idiomas | `textos.mjs` y `portada.mjs` |
| Instalación, chuleta, recetas, preguntas y comparación | `paginas.mjs` y `comparar/` |
| Enlaces, menú, títulos y descripciones | `sitio.mjs` |
| Etiquetas y archivos para buscadores | `seo.mjs` |
| Programas de la portada y su salida | `fragmentos/` y `datos/salidas.json` |
| Azulejos | `azulejos/`, un paquete escrito en HyperEZ |

`docs/`, `idiomas/`, `ejemplos/` y los demás archivos de HyperEZ están en `contenido/`, que es una copia de su
repositorio. No se edita a mano. Para traer la última versión:

```bash
npm run actualizar
npm run construir
```

`actualizar` descarga HyperEZ de GitHub. Para usar una copia local: `npm run actualizar -- ../HyperEZ`. El constructor
avisa de los enlaces internos rotos.

## Regenerar los recursos

Estos guiones necesitan Python, `pip install pillow imageio-ffmpeg` y el compilador `hez`. Usan el que esté en
el `PATH`; `HEZ_BIN` indica otra ruta y `HEZ_WSL`, la de un `hez` de Linux dentro de WSL.

```bash
python capturar.py
python preparar.py azulejos
python preparar.py clips videos
```

- `capturar.py` ejecuta los programas de la portada, guarda su salida real y compila todas las traducciones de los
  programas y ejemplos a los seis idiomas.
- `preparar.py` dibuja los azulejos y prepara los clips de Limitador y los vídeos.

Los clips y los vídeos ya están en `recursos/`. Para volver a generarlos hace falta el repositorio de HyperEZ, con su
carpeta indicada en la variable `HYPEREZ`.

Las tipografías (Anybody y Atkinson Hyperlegible) se distribuyen con la licencia SIL Open Font; los textos están en
`recursos/fuentes/`.

## Licencia

MIT o Apache 2.0, la que prefieras, igual que HyperEZ. Las tipografías mantienen la suya.

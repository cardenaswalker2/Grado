# Una Nueva Etapa — Experiencia Digital de Graduación

Una dedicatoria interactiva, editorial y minimalista diseñada con estética **Apple Premium White**, creada por **Luis Cárdenas (L.C.)** para acompañar a sus amigos y amigas en el cierre de su etapa escolar y el comienzo de una nueva historia.

---

## Estructura del proyecto

```text
Fin-Etapa/
├── index.html          # Estructura semántica completa
├── css/
│   └── styles.css      # Estética blanca, 3D sutil, glassmorphism y responsive
├── js/
│   └── app.js          # Configuración, personalización, reproductor, 3D y confeti
├── assets/
│   ├── favicon.svg     # Ícono minimalista de birrete
│   ├── musica.mp3      # (Por agregar) Música instrumental de fondo
│   └── images/         # Carpeta opcional para recursos visuales adicionales
└── README.md
```

---

## 1. Cómo abrir el proyecto

No necesitas instalar nada ni usar servidores complejos:

1. Abre la carpeta del proyecto.
2. Haz doble clic en **`index.html`** para abrirlo directamente en Chrome, Edge, Safari o Firefox.
3. También funciona si lo sirves con cualquier servidor local (por ejemplo, `Live Server` en VS Code o `npx serve`).

---

## 2. Cómo colocar la música descargada

El reproductor ya está configurado y listo para funcionar automáticamente cuando agregues el audio:

1. Descarga o elige la canción instrumental emotiva que desees en formato **MP3**.
2. Renombra el archivo exactamente a **`musica.mp3`**.
3. Guárdalo dentro de la carpeta **`assets/`**, de modo que quede en:
   `assets/musica.mp3`
4. Recarga la página. Al presionar **"Abrir este mensaje"** o el botón de reproducir del reproductor flotante, la música comenzará suavemente.

> **Nota:** Si todavía no has colocado `assets/musica.mp3`, la página seguirá funcionando con normalidad y mostrará un aviso discreto en el reproductor.

---

## 3. Cómo personalizar los textos y la configuración

Abre el archivo **`js/app.js`** y edita el bloque `CONFIG` al principio del archivo. Desde ahí puedes cambiar en un solo lugar:

- `senderName`: Nombre del remitente (por defecto `"Luis Cárdenas"`).
- `senderInitials`: Iniciales de la firma (`"L.C."`).
- `defaultRecipient`: Nombre por defecto si no se pasa ninguno en el enlace.
- `defaultGender`: `"m"` (hombre) o `"f"` (mujer) por defecto.
- `publicBaseUrl`: URL pública (`https://cardenaswalker2.github.io/Grado/`).
- `graduationDate`: Fecha de la graduación (por defecto `"2 de diciembre"`).
- `schoolYears`: Duración de la etapa escolar (`"11 años"`).
- `musicPath`: Ruta del archivo de audio (`"assets/musica.mp3"`).
- `showReligiousMessage`: Cambia entre `true` o `false` para mostrar u ocultar el párrafo espiritual.
- `quotes`: Las cinco frases destacadas que aparecen entre los momentos de la carta.

---

## 4. Cómo generar enlaces personalizados para cada amigo o amiga

La página lee automáticamente los parámetros **`?para=`** (nombre) y **`&g=`** (`f` para mujer, `m` para hombre) en la dirección web.

### Opción A — Manualmente (con tu enlace de GitHub Pages)
Agrega `?para=Nombre&g=f` o `?para=Nombre&g=m` al final de tu enlace publicado:

- **Para una amiga:** `https://cardenaswalker2.github.io/Grado/?para=Valentina&g=f`
- **Para un amigo:** `https://cardenaswalker2.github.io/Grado/?para=Mateo&g=m`
- **Enlace general:** `https://cardenaswalker2.github.io/Grado/`

### Opción B — Desde la propia página (acceso discreto)
Al final de la carta, en el pie de página (`Luis Cárdenas (L.C.)`), haz **3 clics seguidos sobre `L.C.`**. Se abrirá una ventana privada donde podrás escribir el nombre, elegir **Mujer** u **Hombre**, copiar el enlace listo para enviar por WhatsApp o previsualizarlo al instante.

---

## 5. Cómo subirlo a tu GitHub y activarlo en GitHub Pages

1. Abre una terminal en esta carpeta y ejecuta:
   ```bash
   git init
   git add .
   git commit -m "Dedicatoria de graduación"
   git branch -M main
   git remote add origin https://github.com/cardenaswalker2/Grado.git
   git push -u origin main
   ```
2. Entra a tu repositorio en GitHub → **Settings → Pages**.
3. En **Source**, selecciona **Deploy from a branch**, elige la rama `main` y la carpeta `/ (root)` y haz clic en **Save**.
4. En ~1 minuto tu página estará en vivo en:
   `https://cardenaswalker2.github.io/Grado/`

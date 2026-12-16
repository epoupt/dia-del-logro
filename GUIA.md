# Sistema de votación – Día del Logro (v3)

**Arquitectura (todo gratis):**

```
Votantes (celular) ──► Página web en GitHub Pages  (index.html, pantalla.html)
                         │  "Iniciar sesión con Google"  (Google Cloud – Client ID)
                         ▼
                      Apps Script (API)  ──►  Google Sheets (datos + menú de la jefa)
```

Todo se crea con la cuenta **calidaddeodontologia@gmail.com**, para que quede a nombre de la oficina.

---

## Paso 1 · Hoja de cálculo + Apps Script (unos 10 min)

1. En el Drive de la cuenta de calidad, crea una **hoja nueva**: *"Votación Día del Logro"*. No reutilices la de la versión Forms.
2. Entra a **Extensiones → Apps Script**. Borra el contenido de `Código.gs` y pega **`apps-script/Codigo.gs`**. En esta versión **no** hay archivos HTML en Apps Script.
3. Guarda (Ctrl+S), vuelve a la hoja y recárgala (F5). Usa **🗳️ Día del Logro → Preparar hojas** y acepta los permisos (Configuración avanzada → Ir a… → Permitir).
4. Publica la API: **Implementar → Nueva implementación → ⚙️ Aplicación web**
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**. Tiene que ser esta opción, no "con cuenta de Google". La seguridad la da el login de Google que verifica el script.
5. Copia la **URL de la aplicación web** (termina en `/exec`). Es tu **API_URL**.

Para comprobarlo, abre esa URL en el navegador. Debe decir `API Día del Logro activa ✅`.

## Paso 2 · GitHub Pages (unos 10 min)

1. Crea una cuenta en <https://github.com> con el correo de calidad. Usuario sugerido: `calidad-odontologia-upt`.
2. **New repository** → nombre `dia-del-logro` → **Public** → Create.
3. **Add file → Upload files** → arrastra **todo el contenido de la carpeta `web/`**: `index.html`, `pantalla.html`, `estilos.css`, `comun.js`, `config.js`, `qrcode.min.js`. Opcional: un `logo.png` de la escuela. → *Commit changes*.
4. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → Save.
5. Espera 1 o 2 minutos. Tu página queda en:
   `https://calidad-odontologia-upt.github.io/dia-del-logro/`
   El **origen** que pide Google en el paso 3 es solo `https://calidad-odontologia-upt.github.io`, sin la parte `/dia-del-logro`.

## Paso 3 · Credencial "Iniciar sesión con Google" (unos 10 min)

1. Entra a <https://console.cloud.google.com> con la cuenta de calidad → **Crear proyecto** → *"Dia del Logro"*.
2. Menú → **APIs y servicios → Pantalla de consentimiento de OAuth**. En la consola nueva aparece como *Google Auth Platform*.
   - **Información de la marca:** nombre de la app *"Votación Día del Logro"* y el correo de asistencia.
   - **Público:** *Externo*.
   - Importante: en **Público / Audiencia**, pulsa **"Publicar app"** para pasarla a **En producción**. Si se queda en *Prueba*, solo pueden entrar los "usuarios de prueba". Como solo se piden datos básicos (correo y nombre), Google no exige verificación.
3. **Clientes → Crear cliente** (o *Credenciales → Crear credenciales → ID de cliente de OAuth*):
   - Tipo: **Aplicación web**
   - **Orígenes de JavaScript autorizados:** `https://calidad-odontologia-upt.github.io` (sin barra al final)
   - Crear y copiar el **ID de cliente** (termina en `.apps.googleusercontent.com`).

## Paso 4 · Conectar todo

1. **En GitHub:** abre `config.js` → ✏️ (Edit) → pega `API_URL` y `CLIENT_ID` → *Commit changes*.
2. **En la hoja Config:**
   - *Client ID de Google* → el mismo ID de cliente.
   - *Enlace de la página web* → `https://calidad-odontologia-upt.github.io/dia-del-logro`

## Paso 5 · Prueba

1. Llena **Proyectos** (solo nombre y equipo) y **Jurados** (pon tu correo). Opcional: agrega `gmail.com` en *Dominios permitidos* para probar con cuentas Gmail.
2. **▶ Abrir votación** → **🔗 Ver enlaces**.
3. Desde el celular: entra, califica como jurado. Luego quítate de Jurados, recarga y vota como estudiante. Pide a un compañero @virtual.upt.pe que vote.
4. En la PC, abre la **pantalla del evento** e ingresa con la cuenta de calidad:
   - **H** → mostrar u ocultar puntajes
   - **R** → revelar podio (3.º → 2.º → 1.º con confeti)
   - **F** → pantalla completa
5. Al terminar: **Nueva edición**, borra `gmail.com` de *Dominios permitidos* y sácate de las listas.

---

## Páginas del sistema

| Página | Para quién | Qué hace |
|---|---|---|
| `/` (index) | Todos | Votar (estudiantes y docentes: 1 voto por categoría; jurado: rúbrica) |
| `/vivo.html` | Todos (sin login) | Proyectos por categoría, ⭐ seguir a tu equipo, participación y **revelación de ganadores en vivo**. Nunca muestra puntajes. |
| `/control.html` | Solo administradores | Abrir/cerrar votación, **revelar 2.º y 1.º por categoría** (sale en todos los celulares 10 s después), resultados detallados |
| `/cartel.html` | Oficina | Afiche A4 con QR para imprimir y pegar en las paredes |
| `/mapa.html` | Todos / organizadores | Mapa de mesas. Público: ver dónde está cada proyecto. Organizadores (Config → "Correos organizadores"): asignar proyectos a mesas y poner o corregir el tema de los grupos |

**Mapa:** el archivo `mapa.svg` va en la misma carpeta. Cada mesa debe tener un id que empiece con `mesa-` (ej. `mesa-01`), `zona-` o `stand-`. Los paneles de pósteres son `panel-1a`, `panel-1b`… (panel 1, lados A y B: un póster por lado); en el mapa se ven como **P1A, P1B, P2A…** junto a las mesas 15–17.

## Para la jefa: cada evento

**Nueva edición** (en la hoja) → escribir proyectos y su categoría → imprimir el **cartel** → desde su celular, en **control.html**: **▶ Abrir votación** → al final **■ Cerrar votación** → **Revelar** 2.º y 1.º de cada categoría (todos lo ven en **vivo.html**).
El acta está en la hoja *Resultados* (Archivo → Descargar → PDF).

## Mantenimiento (para ti)

- **Si cambias `Codigo.gs`:** Implementar → *Gestionar implementaciones* → ✏️ → Versión: **Nueva versión**. Así se mantiene la misma URL. **No** uses "Nueva implementación", porque cambia la URL y tendrías que editar `config.js`.
- **Si cambias la página:** edita los archivos en GitHub. Se actualiza en 1 o 2 minutos.
- Dale acceso de editor a la hoja a tu correo, y agrégate como *collaborator* en el repositorio de GitHub (Settings → Collaborators) para dar soporte sin usar la cuenta de calidad.

## Problemas comunes

| Síntoma | Causa / solución |
|---|---|
| "Falta configurar" en la página | `config.js` todavía tiene `PEGA_AQUI…` |
| Error `origin_mismatch` o el botón de Google no aparece | El origen en Google Cloud no coincide exactamente con `https://usuario.github.io` |
| "Acceso bloqueado: la app está en modo de prueba" | Falta *Publicar app* (Paso 3.2) |
| "El inicio de sesión no corresponde a esta aplicación" | El Client ID de la hoja Config es distinto al de `config.js` |
| "No hay conexión con el servidor" | API_URL mal copiada, o la implementación no está en *Cualquier usuario* |
| El login no abre desde Instagram o Facebook | Abrir el enlace en Chrome o Safari (la página lo avisa) |
| "Cuenta no habilitada" | El votante entró con un Gmail personal; debe usar su cuenta @virtual.upt.pe |

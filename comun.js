/* Funciones compartidas por index.html y pantalla.html */
(function () {
  const CFG = window.APP_CONFIG || {};

  const Sesion = {
    get() { try { return sessionStorage.getItem('dl_sesion'); } catch (e) { return null; } },
    set(v) { try { sessionStorage.setItem('dl_sesion', v); } catch (e) {} },
    clear() { try { sessionStorage.removeItem('dl_sesion'); } catch (e) {} }
  };

  function configurado() {
    return CFG.API_URL && CFG.CLIENT_ID && !/PEGA_AQUI/.test(CFG.API_URL + CFG.CLIENT_ID);
  }

  async function api(accion, datos) {
    const cuerpo = Object.assign({ accion: accion, sesion: Sesion.get() }, datos || {});
    let res;
    try {
      // text/plain evita la verificación CORS previa; Apps Script lo acepta.
      res = await fetch(CFG.API_URL, { method: 'POST', body: JSON.stringify(cuerpo) });
    } catch (e) {
      throw new Error('No hay conexión con el servidor. Revisa tu internet e intenta de nuevo.');
    }
    let j;
    try { j = await res.json(); } catch (e) { throw new Error('El servidor respondió con un error. Intenta de nuevo.'); }
    if (!j.ok) {
      const err = new Error(j.error === 'SESION_EXPIRADA' ? 'Tu sesión expiró. Vuelve a iniciar sesión.' : j.error);
      if (j.error === 'SESION_EXPIRADA') { Sesion.clear(); err.expirada = true; }
      throw err;
    }
    return j.data;
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /** Navegadores internos de apps (Instagram, Facebook, TikTok...) bloquean el login de Google. */
  function navegadorInterno() {
    return /FBAN|FBAV|FB_IAB|Instagram|Line\/|TikTok|musical_ly|Snapchat|; wv\)/i.test(navigator.userAgent || '');
  }

  function botonGoogle(contenedor, alIngresar) {
    if (!(window.google && google.accounts && google.accounts.id)) {
      setTimeout(function () { botonGoogle(contenedor, alIngresar); }, 150);
      return;
    }
    google.accounts.id.initialize({
      client_id: CFG.CLIENT_ID,
      callback: function (r) { alIngresar(r.credential); },
      auto_select: false,
      cancel_on_tap_outside: true
    });
    google.accounts.id.renderButton(contenedor, {
      theme: 'filled_blue', size: 'large', shape: 'pill', text: 'signin_with', locale: 'es', width: 280
    });
  }

  function cerrarSesion() {
    Sesion.clear();
    try { google.accounts.id.disableAutoSelect(); } catch (e) {}
    location.reload();
  }

  /** Confeti ligero sin librerías. */
  function confeti(duracionMs) {
    const c = document.createElement('canvas');
    c.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9999';
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    const W = c.width = innerWidth, H = c.height = innerHeight;
    const colores = ['#2D366F', '#BE9C5D', '#ffffff', '#e8d5a8', '#4a56a6'];
    const piezas = Array.from({ length: 160 }, function () {
      return {
        x: Math.random() * W, y: -20 - Math.random() * H * 0.5,
        w: 6 + Math.random() * 6, h: 8 + Math.random() * 8,
        vy: 2 + Math.random() * 3.5, vx: -1.5 + Math.random() * 3,
        r: Math.random() * Math.PI, vr: -0.2 + Math.random() * 0.4,
        c: colores[Math.floor(Math.random() * colores.length)]
      };
    });
    const fin = performance.now() + (duracionMs || 3000);
    (function paso(t) {
      ctx.clearRect(0, 0, W, H);
      piezas.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (t < fin) requestAnimationFrame(paso); else c.remove();
    })(performance.now());
  }

  /** Cuenta animada de un número a otro. */
  function contar(el, hasta) {
    const desde = Number(el.dataset.v || 0);
    el.dataset.v = hasta;
    if (desde === hasta) { el.textContent = hasta; return; }
    const ini = performance.now(), dur = 700;
    (function paso(t) {
      const k = Math.min(1, (t - ini) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = Math.round(desde + (hasta - desde) * e);
      if (k < 1) requestAnimationFrame(paso);
    })(ini);
  }

  window.DL = { CFG, Sesion, configurado, api, esc, navegadorInterno, botonGoogle, cerrarSesion, confeti, contar };
})();

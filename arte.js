// Arte de la portada: un campo de caracteres quieto que cubre toda la pantalla.
// El dibujo no cambia de lugar: cada punto se prende y se apaga donde está. El mouse los junta y deja un rastro de cuadros.
(() => {
  const CANTIDAD = 1;    // más alto, más puntos
  const PARPADEO = 1;    // más alto, se prenden y apagan más rápido; 0 los deja fijos
  const ALCANCE = 150;   // píxeles alrededor del mouse que reaccionan
  const TINTA = '#1D1D1B';
  const CUADRO = '#1D1D1B', LETRA = '#F5F5F5'; // rastro del mouse. Para volver al naranja: CUADRO '#FF4000' y LETRA '#1D1D1B'
  const TRAMA = '...::-=+*#', RUIDO = '/\\[]<>+=*#01';

  const inicio = document.querySelector('.inicio'), lienzo = inicio.querySelector('.arte');
  const c = lienzo.getContext('2d');
  const quieto = matchMedia('(prefers-reduced-motion:reduce)');
  let W, H, cols, filas, ancho, alto, cuerpo, campo, azar, fase, ritmo, calor, tapado, reloj = 0, visible = true;
  const mouse = { x: 0, y: 0, dx: 0, dy: 0, fuerza: 0, dentro: false };

  // Siempre los mismos números: el dibujo es igual en cada visita
  const numero = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
  const nube = (x, y) => {
    const i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j, u = a * a * (3 - 2 * a), v = b * b * (3 - 2 * b);
    return (numero(i, j, 1) * (1 - u) + numero(i + 1, j, 1) * u) * (1 - v) + (numero(i, j + 1, 1) * (1 - u) + numero(i + 1, j + 1, 1) * u) * v;
  };

  function medir() {
    const r = devicePixelRatio || 1;
    W = inicio.clientWidth; H = inicio.clientHeight;
    lienzo.width = W * r; lienzo.height = H * r;
    c.setTransform(r, 0, 0, r, 0, 0);
    c.textBaseline = 'top';
    cuerpo = W < 761 ? 9 : Math.min(14, Math.max(11, W / 125));
    c.font = `275 ${cuerpo}px "Geist Mono",monospace`;
    ancho = c.measureText('M').width; alto = cuerpo * 1.05;
    cols = Math.ceil(W / ancho); filas = Math.ceil(H / alto);
    const n = cols * filas;
    campo = new Float32Array(n); azar = new Float32Array(n); fase = new Float32Array(n); ritmo = new Float32Array(n); calor = new Float32Array(n); tapado = new Uint8Array(n);
    // Lugar de los textos: ahí no se dibuja nada
    const base = inicio.getBoundingClientRect();
    const textos = [...inicio.querySelectorAll('.inicio-datos,.inicio-texto,.inicio-titulo,.inicio-bajar')].map(e => {
      const g = document.createRange(); g.selectNodeContents(e);
      const q = g.getBoundingClientRect();
      return [q.left - base.left - 12, q.top - base.top - 8, q.right - base.left + 12, q.bottom - base.top + 8];
    });
    for (let f = 0, k = 0; f < filas; f++) for (let q = 0; q < cols; q++, k++) {
      const x = (q + .5) * ancho, y = (f + .5) * alto;
      const v = nube(x / 210, y / 150) * .62 + nube(x / 74 + 9, y / 60 + 4) * .28 + nube(x / 26, y / 24 + 7) * .1;
      campo[k] = Math.max(0, Math.min(1, (v - .4) / .3));
      azar[k] = numero(q, f, 2); fase[k] = numero(q, f, 3) * 6.283; ritmo[k] = .5 + numero(q, f, 4) * 1.1;
      tapado[k] = textos.some(t => x > t[0] && x < t[2] && y > t[1] && y < t[3]) ? 1 : 0;
    }
  }

  function pintar() {
    c.clearRect(0, 0, W, H);
    const capas = [`275 ${cuerpo}px "Geist Mono",monospace`, `780 ${cuerpo}px "Geist Mono",monospace`], radio = ALCANCE * ALCANCE;
    for (let f = 0, k = 0; f < filas; f++) {
      let fino = '', grueso = '';
      const y = f * alto, dy = y + alto / 2 - mouse.y;
      for (let q = 0; q < cols; q++, k++) {
        if (tapado[k]) { fino += ' '; grueso += ' '; continue; }
        const dx = (q + .5) * ancho - mouse.x;
        const cerca = mouse.fuerza > .01 ? mouse.fuerza * Math.exp(-(dx * dx + dy * dy) / radio * 1.6) : 0;
        const nivel = Math.min(1, campo[k] * .85 + cerca * .7);
        const prendido = .5 + .5 * Math.sin(fase[k] + reloj * ritmo[k] * PARPADEO);
        let l = ' ', fuerte = false;
        if (azar[k] < (.05 + nivel * 1.05) * CANTIDAD && prendido > .16 - cerca * .16) l = TRAMA[Math.min(9, (nivel * 9.5 + azar[k] * 1.5 - .5) * (.5 + prendido * .5) | 0)] || '.';
        if (calor[k] > azar[k] * .8 + .12) {
          c.fillStyle = CUADRO;
          c.fillRect(q * ancho, y, ancho + .6, alto + .6);
          l = RUIDO[(azar[k] * 997 + reloj * 6 | 0) % RUIDO.length]; fuerte = true;
        }
        fino += fuerte ? ' ' : l; grueso += fuerte ? l : ' ';
      }
      c.fillStyle = TINTA;
      if (fino.trim()) { c.font = capas[0]; c.fillText(fino, 0, y); }
      if (grueso.trim()) { c.fillStyle = LETRA; c.font = capas[1]; c.fillText(grueso, 0, y); }
    }
  }

  let antesX = null, antesY = null;
  inicio.addEventListener('pointermove', e => {
    if (quieto.matches) return;
    const r = inicio.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    if (antesX === null) { antesX = x; antesY = y; if (mouse.fuerza < .05) { mouse.x = x; mouse.y = y; } }
    mouse.dx = x; mouse.dy = y; mouse.dentro = true;
    const pasos = Math.min(40, Math.ceil(Math.hypot(x - antesX, y - antesY) / 10) || 1);
    for (let i = 1; i <= pasos; i++) {
      const q0 = Math.round((antesX + (x - antesX) * i / pasos) / ancho), f0 = Math.round((antesY + (y - antesY) * i / pasos) / alto);
      for (let f = f0 - 2; f <= f0 + 2; f++) for (let q = q0 - 4; q <= q0 + 4; q++) {
        if (f < 0 || q < 0 || f >= filas || q >= cols) continue;
        const d = Math.hypot((q - q0) / 4.5, (f - f0) / 2.6);
        if (d < 1) calor[f * cols + q] = Math.max(calor[f * cols + q], 1 - d * .75);
      }
    }
    antesX = x; antesY = y;
  }, { passive: true });
  const salir = () => { antesX = antesY = null; mouse.dentro = false; };
  inicio.addEventListener('pointerleave', salir);
  inicio.addEventListener('pointercancel', salir);

  let antes = 0;
  function cuadro(ahora) {
    requestAnimationFrame(cuadro);
    if (!visible || quieto.matches || ahora - antes < 32) return; // unos 30 cuadros por segundo
    const dt = Math.min(ahora - antes, 100) / 1000;
    antes = ahora; reloj += dt;
    // Los puntos siguen al mouse un poco atrasados
    mouse.x += (mouse.dx - mouse.x) * Math.min(1, dt * 6);
    mouse.y += (mouse.dy - mouse.y) * Math.min(1, dt * 6);
    mouse.fuerza += ((mouse.dentro ? 1 : 0) - mouse.fuerza) * Math.min(1, dt * 3);
    for (let k = 0; k < calor.length; k++) calor[k] *= .95;
    pintar();
  }

  Promise.allSettled(['275', '780'].map(g => document.fonts.load(`${g} 12px "Geist Mono"`))).then(() => {
    new ResizeObserver(() => { medir(); pintar(); }).observe(inicio);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(inicio);
    medir(); pintar();
    requestAnimationFrame(cuadro);
  });
})();
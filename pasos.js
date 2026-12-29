// Scroll por pasos: cada gesto de la rueda, el trackpad o las flechas pasa a la sección siguiente, despacio.
// En pantallas táctiles no corre: ahí la página se fija sola con el CSS.
(() => {
  const DURACION = 1200; // milisegundos entre una sección y otra: más alto, más lento
  const ALTO_BARRA = 56;
  const raiz = document.documentElement;
  const paradas = [...document.querySelectorAll('.inicio,.portada,.serie,.contacto')];
  const conMouse = matchMedia('(hover:hover) and (pointer:fine) and (min-width:761px)');
  const quieto = matchMedia('(prefers-reduced-motion:reduce)');
  const activo = () => conMouse.matches && !quieto.matches && !document.querySelector('dialog[open]');

  const ajustar = () => raiz.classList.toggle('pasos', conMouse.matches && !quieto.matches);
  conMouse.addEventListener('change', ajustar);
  quieto.addEventListener('change', ajustar);
  ajustar();

  let cuadro = 0, ultimoEvento = 0, ultimaFuerza = 0;

  // Dónde empieza y dónde termina cada sección; si entra en la pantalla, es el mismo punto
  const tramos = () => paradas.map((s, i) => {
    const arriba = i ? s.offsetTop - ALTO_BARRA : 0;
    return { arriba, abajo: Math.max(arriba, s.offsetTop + s.offsetHeight - innerHeight) };
  });
  const seccionEn = (t, y) => {
    let i = 0;
    t.forEach((p, n) => { if (p.arriba <= y + 2) i = n; });
    return i;
  };

  const frenar = () => { cancelAnimationFrame(cuadro); cuadro = 0; };
  const suave = p => p < .5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2; // arranca y frena de a poco
  function ir(destino) {
    frenar();
    const desde = scrollY, tramo = destino - desde;
    if (Math.abs(tramo) < 2) return;
    const dura = DURACION * Math.min(1, Math.max(.45, Math.abs(tramo) / innerHeight));
    let antes = 0, pasado = 0;
    cuadro = requestAnimationFrame(function paso(ahora) {
      // Si la computadora se traba un instante, sigue desde donde estaba en vez de saltar
      pasado += antes ? Math.min(ahora - antes, 60) : 0;
      antes = ahora;
      const p = Math.min(1, pasado / dura);
      scrollTo({ top: desde + tramo * suave(p), behavior: 'instant' });
      cuadro = p < 1 ? requestAnimationFrame(paso) : 0;
    });
  }

  // Devuelve true si se encarga del movimiento; false si la sección es más alta que la pantalla y todavía queda por leer
  function avanzar(sentido, cuanto) {
    const t = tramos(), y = scrollY, i = seccionEn(t, y);
    if (sentido > 0) {
      if (y < t[i].abajo - 2) { if (y + cuanto < t[i].abajo) return false; ir(t[i].abajo); return true; }
      if (t[i + 1]) ir(t[i + 1].arriba);
    } else {
      if (y > t[i].arriba + 2) { if (y - cuanto > t[i].arriba && y <= t[i].abajo + 2) return false; ir(t[i].arriba); return true; }
      if (t[i - 1]) ir(t[i - 1].abajo);
    }
    return true;
  }

  addEventListener('wheel', e => {
    if (!activo() || e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !e.deltaY) return;
    const fuerza = Math.abs(e.deltaY) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1);
    // La inercia del trackpad sigue mandando eventos cada vez más chicos: no cuenta como otro gesto
    const inercia = e.timeStamp - ultimoEvento < 120 && (fuerza < ultimaFuerza || (fuerza === ultimaFuerza && fuerza < 60));
    ultimoEvento = e.timeStamp; ultimaFuerza = fuerza;
    if (cuadro) { e.preventDefault(); return; }
    const t = tramos(), tr = t[seccionEn(t, scrollY)];
    const leyendo = scrollY > tr.arriba + 2 && scrollY < tr.abajo - 2;
    if (inercia && !leyendo) { e.preventDefault(); return; }
    if (avanzar(Math.sign(e.deltaY), fuerza)) e.preventDefault();
  }, { passive: false });

  addEventListener('keydown', e => {
    if (!activo() || e.altKey || e.ctrlKey || e.metaKey) return;
    const espacio = e.key === ' ' && !e.target.closest('a,button');
    const sentido = e.key === 'ArrowDown' || e.key === 'PageDown' || (espacio && !e.shiftKey) ? 1
      : e.key === 'ArrowUp' || e.key === 'PageUp' || (espacio && e.shiftKey) ? -1 : 0;
    if (!sentido) return;
    if (cuadro) { e.preventDefault(); return; }
    if (avanzar(sentido, e.key.startsWith('Arrow') ? 40 : innerHeight * .85)) e.preventDefault();
  });

  // Los enlaces del menú y la barra de desplazamiento mandan sobre la animación
  addEventListener('pointerdown', frenar);
  addEventListener('scrollend', () => {
    if (cuadro || !activo()) return;
    const t = tramos(), y = scrollY;
    if (t.some(p => y >= p.arriba - 2 && y <= p.abajo + 2)) return;
    const puntos = t.flatMap(p => [p.arriba, p.abajo]);
    ir(puntos.reduce((a, b) => Math.abs(b - y) < Math.abs(a - y) ? b : a));
  });
})();

// Marca naranja de la barra: una sola pieza que se desliza de una sección a la otra, al ritmo del scroll.
// Lleva adentro una copia de los nombres en negro y Bold, y por eso el texto cambia justo donde pasa.
(() => {
  const ALTO_BARRA = 56;
  const barra = document.querySelector('.indice'), logo = barra.querySelector('.logo');
  const enlaces = [...barra.querySelectorAll('a:not(.logo)')];
  const secciones = enlaces.map(a => document.querySelector(a.hash));

  const marca = document.createElement('div'), tira = document.createElement('div');
  marca.className = 'marca';
  marca.setAttribute('aria-hidden', 'true');
  tira.append(...enlaces.map(a => { const s = document.createElement('span'); s.textContent = a.textContent; return s; }));
  marca.append(tira);
  barra.append(marca);

  let lugares = [];
  function medir() {
    lugares = enlaces.map(a => ({ x: a.offsetLeft, ancho: a.offsetWidth }));
    [...tira.children].forEach((s, i) => { s.style.left = `${lugares[i].x}px`; s.style.width = `${lugares[i].ancho}px`; });
    mover();
  }
  function mover() {
    // Cada sección suma de 0 a 1 mientras entra en la pantalla: 0 es About me, 1 es Enchinchada…
    const recorrido = innerHeight - ALTO_BARRA;
    const lugar = secciones.reduce((n, s) => n + Math.min(1, Math.max(0, (innerHeight - s.getBoundingClientRect().top) / recorrido)), -1);
    const p = Math.max(0, lugar), i = Math.min(Math.floor(p), lugares.length - 1), j = Math.min(i + 1, lugares.length - 1), r = p - i;
    const x = lugares[i].x + (lugares[j].x - lugares[i].x) * r, ancho = lugares[i].ancho + (lugares[j].ancho - lugares[i].ancho) * r;
    // Desde la portada entra bajando
    marca.style.transform = `translate(${x}px,${Math.min(0, lugar) * 101}%)`;
    // En la portada el nombre va en grande: el logo sube a la barra recién con el primer scroll
    logo.style.transform = `translateY(${Math.max(0, -lugar) * 110}%)`;
    logo.style.visibility = lugar <= -1 ? 'hidden' : '';
    marca.style.width = `${ancho}px`;
    tira.style.transform = `translateX(${-x}px)`;
  }

  addEventListener('scroll', mover, { passive: true });
  new ResizeObserver(medir).observe(barra);
  addEventListener('resize', medir);
  medir();
})();

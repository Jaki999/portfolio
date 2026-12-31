// Grilla de Enchinchada, galería de side projects que corre sola y ventana de proyecto. Los contenidos están en proyectos.js
(() => {
  const VELOCIDAD = 32; // píxeles por segundo
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ventana = document.querySelector('.proyecto');

  const crear = (tag, clase, texto) => {
    const e = document.createElement(tag);
    if (clase) e.className = clase;
    if (texto) e.textContent = texto;
    return e;
  };
  const foto = (src, alt, forma) => {
    if (!src) {
      const h = crear('div', 'foto hueco');
      if (forma) h.style.aspectRatio = forma;
      return h;
    }
    const i = crear('img', 'foto');
    i.src = src; i.alt = alt; i.draggable = false;
    if (forma) i.style.aspectRatio = forma;
    return i;
  };

  // Una foto puede ser solo la ruta o { src, pie }
  const datos = f => typeof f === 'string' ? { src: f } : f || {};
  // Foto con epígrafe. --r es la proporción: con eso el CSS hace que las fotos de una misma fila midan lo mismo de alto
  const figura = (f, nombre, forma) => {
    if (datos(f).video) return pelicula(datos(f), nombre);
    const { src, pie, fondoBlanco } = datos(f), e = crear('figure', fondoBlanco && 'fundida'), i = foto(src, pie ? `${nombre}: ${pie}` : nombre, forma);
    if (src) {
      const medir = () => e.style.setProperty('--r', i.naturalWidth / i.naturalHeight);
      if (i.complete && i.naturalWidth) medir(); else i.addEventListener('load', medir);
    }
    e.append(i);
    if (pie) e.append(crear('figcaption', 'dato', pie));
    return datos(f).materiales ? board(e, i, datos(f).materiales) : e;
  };
  // Video sin sonido y en bucle: se carga y corre solo cuando está en pantalla, y se puede pausar
  const pelicula = ({ video, src, pie }, nombre) => {
    const e = crear('figure', 'pelicula'), v = crear('video', 'foto'), epigrafe = crear('figcaption', 'dato', pie), boton = crear('button', 'dato');
    v.muted = v.loop = v.playsInline = true;
    v.preload = 'none'; v.poster = src; v.src = video;
    v.setAttribute('aria-label', pie ? `${nombre}: ${pie}` : nombre);
    boton.type = 'button';
    let pausado = quieto;
    const rotular = () => { boton.textContent = pausado ? '[Reproducir]' : '[Pausar]'; };
    const correr = () => { v.play().catch(() => {}); };
    const alternar = () => { pausado = !pausado; rotular(); if (pausado) v.pause(); else correr(); };
    boton.addEventListener('click', alternar);
    v.addEventListener('click', alternar);
    new IntersectionObserver(([x]) => { if (!x.isIntersecting) v.pause(); else if (!pausado) correr(); }, { threshold: .2 }).observe(v);
    rotular();
    epigrafe.append(boton);
    e.append(v, epigrafe);
    return e;
  };
  // Material board: números sobre la foto y, al costado, el nombre de cada material. Al señalar uno se marcan los dos
  const board = (e, i, materiales) => {
    const caja = crear('div', 'board'), marco = crear('div', 'board-foto'), lista = crear('ol', 'board-lista');
    i.replaceWith(marco);
    marco.append(i);
    materiales.forEach(([nombre, uso, x, y, claro], n) => {
      const numero = String(n + 1).padStart(2, '0');
      const punto = crear('span', claro ? 'board-numero claro' : 'board-numero', numero), li = crear('li');
      punto.style.left = `${x}%`; punto.style.top = `${y}%`;
      punto.setAttribute('aria-hidden', 'true');
      const num = crear('b', '', numero), texto = crear('span', '', nombre);
      li.append(num, texto, crear('small', '', uso));
      for (const el of [punto, li]) {
        el.addEventListener('pointerenter', () => { punto.classList.add('marcado'); li.classList.add('marcado'); });
        el.addEventListener('pointerleave', () => { punto.classList.remove('marcado'); li.classList.remove('marcado'); });
      }
      marco.append(punto);
      lista.append(li);
    });
    caja.append(e, lista);
    return caja;
  };
  // Lo que va entre *asteriscos* sale resaltado
  const parrafo = texto => {
    const p = crear('p');
    p.append(...texto.split('*').map((s, i) => i % 2 ? crear('mark', '', s) : s));
    return p;
  };

  const pieza = (seccion, p, forma) => {
    const li = crear('li'), a = crear('a', 'pieza');
    a.href = `#${seccion}/${p.id}`;
    a.draggable = false;
    const pie = crear('div', 'pieza-pie');
    pie.append(crear('h3', '', p.nombre), crear('span', 'dato', p.fecha));
    a.append(foto(datos(p.fotos[0]).src, '', forma), pie);
    li.append(a);
    return li;
  };
  const abrir = a => { history.pushState({ proyecto: true }, '', a.hash); mostrar(); };

  /* ---------- Grilla ---------- */
  document.querySelectorAll('.grilla').forEach(grilla => {
    const seccion = grilla.dataset.seccion;
    grilla.append(...PROYECTOS[seccion].map(p => pieza(seccion, p)));
    grilla.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault();
      abrir(a);
    });
  });

  /* ---------- Galería ---------- */  document.querySelectorAll('.galeria').forEach(galeria => {
    const seccion = galeria.dataset.seccion;
    const sentido = galeria.dataset.sentido === 'derecha' ? 1 : -1;
    const pista = crear('ul', 'pista');
    galeria.append(pista);

    const tanda = copia => PROYECTOS[seccion].map(p => {
      const li = pieza(seccion, p, p.forma);
      // Las copias solo sirven para que la cinta no se corte
      if (copia) { li.setAttribute('aria-hidden', 'true'); li.firstChild.tabIndex = -1; }
      return li;
    });
    pista.append(...tanda(false));

    let largo = 0, x = 0, impulso = 0, marcha = 1;
    let encima = false, foco = false, agarre = null, movido = 0, visible = false;

    const medir = () => {
      const n = PROYECTOS[seccion].length;
      while (pista.children.length < n * 2) pista.append(...tanda(true));
      largo = pista.children[n].offsetLeft - pista.children[0].offsetLeft;
      while (largo && pista.children.length / n < Math.ceil(galeria.clientWidth / largo) + 1) pista.append(...tanda(true));
    };
    const ubicar = () => {
      if (!largo) return;
      x = ((x % largo) - largo) % largo;
      pista.style.transform = `translate3d(${x}px,0,0)`;
    };

    galeria.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') encima = true; });
    galeria.addEventListener('pointerleave', () => { encima = false; });
    galeria.addEventListener('focusin', e => {
      if (!e.target.matches(':focus-visible')) return;
      foco = true;
      galeria.scrollLeft = 0;
      x = -e.target.parentElement.offsetLeft + pista.children[0].offsetLeft;
      ubicar();
    });
    galeria.addEventListener('focusout', () => { foco = false; });
    window.addEventListener('pointermove', () => { foco = false; }, { passive: true });

    // Arrastre con mouse o dedo
    galeria.addEventListener('pointerdown', e => {
      if (e.button) return;
      agarre = { x: e.clientX, t: e.timeStamp }; movido = 0; impulso = 0;
    });
    window.addEventListener('pointermove', e => {
      if (!agarre) return;
      const d = e.clientX - agarre.x, dt = Math.max(e.timeStamp - agarre.t, 1);
      movido += Math.abs(d);
      x += d;
      impulso = impulso * .6 + (d / dt * 1000) * .4;
      agarre = { x: e.clientX, t: e.timeStamp };
      if (movido > 6) galeria.classList.add('agarrada');
      ubicar();
    });
    const soltar = () => { agarre = null; galeria.classList.remove('agarrada'); };
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);
    galeria.addEventListener('wheel', e => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
      e.preventDefault();
      x -= e.deltaX;
      ubicar();
    }, { passive: false });
    galeria.addEventListener('click', e => {
      const a = e.target.closest('a');
      if (!a) return;
      e.preventDefault();
      if (movido > 6) { movido = 0; return; }
      abrir(a);
    });

    new ResizeObserver(() => { medir(); ubicar(); }).observe(galeria);
    new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(galeria);

    let antes = performance.now();
    requestAnimationFrame(function paso(ahora) {
      const dt = Math.min((ahora - antes) / 1000, .1);
      antes = ahora;
      if (visible && !agarre && !ventana.open) {
        // Nunca se detiene: con el mouse encima solo va más lenta, para poder leer y hacer clic
        marcha += ((quieto || foco ? 0 : encima ? .4 : 1) - marcha) * Math.min(1, dt * 4);
        impulso *= Math.exp(-dt * 3.5);
        if (marcha > .002 || Math.abs(impulso) > 1) {
          x += (sentido * VELOCIDAD * marcha + impulso) * dt;
          ubicar();
        }
      }
      requestAnimationFrame(paso);
    });
  });

  /* ---------- Proyecto abierto ---------- */
  const buscar = () => {
    const [seccion, id] = decodeURIComponent(location.hash.slice(1)).split('/');
    const lista = Object.hasOwn(PROYECTOS, seccion) ? PROYECTOS[seccion] : [];
    const i = lista.findIndex(p => p.id === id);
    return i < 0 ? null : { seccion, p: lista[i], sigue: lista[(i + 1) % lista.length] };
  };

  // Al cerrar, el proyecto baja (animación "cerrar" de mono.css) y desaparece cuando termina de bajar
  const ESPERA_MAXIMA = 2500; // por si el navegador nunca avisa que terminó
  let bajando = 0, volviendo = false;
  const quitar = () => {
    clearTimeout(bajando); bajando = 0;
    if (ventana.open) ventana.close();
    ventana.classList.remove('cerrando');
    document.documentElement.classList.remove('con-proyecto');
  };
  ventana.addEventListener('animationend', e => { if (bajando && e.target === ventana && e.animationName === 'cerrar') quitar(); });
  function mostrar() {
    volviendo = false;
    const r = buscar();
    if (!r) {
      if (!ventana.open || quieto) return quitar();
      if (!bajando) { ventana.classList.add('cerrando'); bajando = setTimeout(quitar, ESPERA_MAXIMA); }
      return;
    }
    clearTimeout(bajando); bajando = 0;
    ventana.classList.remove('cerrando');
    const { seccion, p, sigue } = r;
    ventana.querySelector('.proyecto-seccion').replaceChildren(seccion === 'enchinchada' ? 'Enchinchada' : 'Side projects', crear('span', '', ' / '), p.nombre);
    ventana.querySelector('h2').textContent = p.nombre;
    ventana.querySelector('.proyecto-ficha').replaceChildren(...(p.ficha || [['Tipo', p.dato], ['Fecha', p.fecha]]).map(([a, b]) => {
      const fila = crear('div');
      fila.append(crear('dt', '', a), crear('dd', '', b));
      return fila;
    }));
    ventana.querySelector('.proyecto-texto').replaceChildren(...[].concat(p.texto).map(parrafo));
    const [primera, ...resto] = p.fotos.length ? p.fotos.map(f => figura(f, p.nombre)) : ['7/5', '4/3', '4/3'].map(f => figura('', '', f));
    ventana.querySelector('.proyecto-portada').replaceChildren(primera);
    ventana.querySelector('.proyecto-fotos').replaceChildren(...resto);
    const otro = ventana.querySelector('.proyecto-sigue');
    otro.href = `#${seccion}/${sigue.id}`;
    otro.querySelector('strong').textContent = sigue.nombre;
    otro.querySelector('.sigue-fecha').textContent = sigue.fecha;
    document.documentElement.classList.add('con-proyecto');
    if (!ventana.open) ventana.showModal();
    ventana.scrollTop = 0;
  }
  function cerrar() {
    if (bajando || volviendo) return; // un doble clic no tiene que volver dos veces
    if (history.state?.proyecto) { volviendo = true; return history.back(); }
    history.replaceState(null, '', location.pathname + location.search);
    mostrar();
  }
  ventana.querySelector('.proyecto-cerrar').addEventListener('click', cerrar);
  ventana.addEventListener('cancel', e => { e.preventDefault(); cerrar(); });
  ventana.addEventListener('close', () => { if (!ventana.open && buscar()) cerrar(); });
  ventana.querySelector('.proyecto-sigue').addEventListener('click', e => {
    e.preventDefault();
    history.replaceState(history.state, '', e.currentTarget.hash);
    mostrar();
    ventana.querySelector('.proyecto-cerrar').focus();
  });
  window.addEventListener('popstate', mostrar);
  mostrar();
})();

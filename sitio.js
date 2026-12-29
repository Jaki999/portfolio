// Marca en la barra la sección que se está viendo; sobre la carátula, la barra es transparente
const BARRA = 56;
const barra = document.querySelector('.indice'), inicio = document.querySelector('.inicio');
const enlaces = [...barra.querySelectorAll('a:not(.logo)')];
const secciones = enlaces.map(a => document.querySelector(a.hash));

function actualizar() {
  const alFinal = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  let actual = -1;
  barra.classList.toggle('sobre-inicio', inicio.getBoundingClientRect().bottom > BARRA + 4);
  secciones.forEach((s, i) => { if (s.getBoundingClientRect().top <= BARRA + 80) actual = i; });
  if (alFinal) actual = secciones.length - 1;
  enlaces.forEach((a, i) => i === actual ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
}

let pendiente = false;
window.addEventListener('scroll', () => {
  if (pendiente) return;
  pendiente = true;
  requestAnimationFrame(() => { pendiente = false; actualizar(); });
}, { passive: true });
window.addEventListener('resize', actualizar);
window.addEventListener('load', actualizar);

// Fecha de la última publicación, con puntos
const fecha = new Date(document.lastModified);
document.querySelector('.actualizado').textContent = [fecha.getDate(), fecha.getMonth() + 1, fecha.getFullYear()].map(n => String(n).padStart(2, '0')).join('.');

// Al abrir o recargar, siempre arranca arriba
history.scrollRestoration = 'manual';
actualizar();
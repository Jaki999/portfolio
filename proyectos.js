// Acá se cargan los proyectos. Para sumar uno, copiar un bloque { ... } completo.
//   id:     nombre corto para el link, sin espacios ni acentos
//   dato:   si son dos cosas, separadas con una barra: 'Materia / Cátedra'
//   fecha:  con puntos: '26.11.2026'
//   fotos:  ['img/casa-1.jpg', 'img/casa-2.jpg']; la primera es la que se ve en la página
//   forma:  solo en side projects, proporción de la foto en la galería: '4/3' apaisada, '3/4' vertical, '1/1' cuadrada
// En Enchinchada las fotos se recortan solas, desde el centro, para que todas entren en una pantalla.
// Mientras no haya fotos se muestra un recuadro con una cruz.
const PROYECTOS = {
  enchinchada: [
    { id: 'proyecto-1', nombre: 'Proyecto 1', dato: 'Materia / Cátedra', fecha: 'DD.MM.AAAA', texto: 'El programa, el lugar y la idea principal, en una o dos oraciones.', fotos: [] },
    { id: 'proyecto-2', nombre: 'Proyecto 2', dato: 'Materia / Cátedra', fecha: 'DD.MM.AAAA', texto: 'El programa, el lugar y la idea principal, en una o dos oraciones.', fotos: [] },
    { id: 'proyecto-3', nombre: 'Proyecto 3', dato: 'Materia / Cátedra', fecha: 'DD.MM.AAAA', texto: 'El programa, el lugar y la idea principal, en una o dos oraciones.', fotos: [] },
    { id: 'proyecto-4', nombre: 'Proyecto 4', dato: 'Materia / Cátedra', fecha: 'DD.MM.AAAA', texto: 'El programa, el lugar y la idea principal, en una o dos oraciones.', fotos: [] }
  ],
  'side-projects': [
    { id: 'side-1', nombre: 'Side project 1', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '1/1', fotos: [] },
    { id: 'side-2', nombre: 'Side project 2', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '4/3', fotos: [] },
    { id: 'side-3', nombre: 'Side project 3', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/4', fotos: [] },
    { id: 'side-4', nombre: 'Side project 4', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/2', fotos: [] }
  ]
};

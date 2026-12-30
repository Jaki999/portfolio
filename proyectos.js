// Acá se cargan los proyectos. Para sumar uno, copiar un bloque { ... } completo.
//   id:     nombre corto para el link, sin espacios ni acentos
//   dato:   si son dos cosas, separadas con una barra: 'Materia / Cátedra'
//   fecha:  con puntos: '26.11.2026'
//   ficha:  opcional, los datos que se ven al abrir el proyecto: [['Tipo', 'Vivienda'], ['Lugar', 'Buenos Aires']]
//   texto:  una frase, o varios párrafos: ['Uno.', 'Dos.']. Lo que va entre *asteriscos* sale resaltado en naranja
//   fotos:  ['img/casa-1.jpg', 'img/casa-2.jpg']; la primera es la que se ve en la página
//           para ponerle epígrafe a una foto: { src: 'img/casa-1.jpg', pie: 'Cocina' }
//           si la foto tiene fondo blanco, sumarle fondoBlanco: true y se funde con el color de la página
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
    {
      id: 'esquicio-renderizado', nombre: 'Esquicio renderizado', dato: 'Cocina / Dormitorio', fecha: '30.12.2025', forma: '7/5',
      ficha: [
        ['Tipo', 'Esquicio de renders'],
        ['Fecha', '30.12.2025'],
        ['Duración', '[3 horas]'],
        ['Ambientes', 'Cocina / Dormitorio'],
        ['Materiales', 'Madera oscura / Acero arenado / Lino / Esterilla'],
        ['Programas', 'SketchUp / D5 Render']
      ],
      texto: [
        'Un ejercicio con límite de tiempo: *tres horas para llevar un moodboard a dos ambientes.*',
        'La cocina y el dormitorio comparten la misma paleta. La madera oscura y el piso espigado arman la base, el acero y el lino la aclaran, y el celeste queda como acento: la banqueta en la cocina, los tiradores del placard en el dormitorio.',
        'La luz entra baja y de costado en las dos escenas, para que se note la textura de cada material.'
      ],
      fotos: [
        { src: 'img/esquicio-cocina.jpg', pie: 'Cocina' },
        { src: 'img/esquicio-materiales.jpg', pie: 'Moodboard de materiales', fondoBlanco: true },
        { src: 'img/esquicio-dormitorio.jpg', pie: 'Dormitorio' }
      ]
    },
    { id: 'side-2', nombre: 'Side project 2', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '4/3', fotos: [] },
    { id: 'side-3', nombre: 'Side project 3', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/4', fotos: [] },
    { id: 'side-4', nombre: 'Side project 4', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/2', fotos: [] }
  ]
};

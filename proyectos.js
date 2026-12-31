// Acá se cargan los proyectos. Para sumar uno, copiar un bloque { ... } completo.
//   id:     nombre corto para el link, sin espacios ni acentos
//   dato:   si son dos cosas, separadas con una barra: 'Materia / Cátedra'
//   fecha:  con puntos: '26.11.2026'
//   ficha:  opcional, los datos que se ven al abrir el proyecto: [['Tipo', 'Vivienda'], ['Lugar', 'Buenos Aires']]
//   texto:  una frase, o varios párrafos: ['Uno.', 'Dos.']. Lo que va entre *asteriscos* sale resaltado en naranja
//   fotos:  ['img/casa-1.jpg', 'img/casa-2.jpg']; la primera es la que se ve en la página
//           para ponerle epígrafe a una foto: { src: 'img/casa-1.jpg', pie: 'Cocina' }
//           si la foto tiene fondo blanco, sumarle fondoBlanco: true y se funde con el color de la página
//           para un material board, sumarle materiales: [['Nombre', 'Dónde va', x, y]], con x e y en % sobre la foto; 'claro' al final si el número va sobre algo oscuro
//           para un video: { video: 'img/casa.mp4', src: 'img/casa-video.jpg', pie: 'Recorrido' }; src es la imagen que se ve mientras carga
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
      id: 'esquicio-renderizado', nombre: 'Esquicio renderizado', dato: 'Cocina / Dormitorio', fecha: '30.11.2025', forma: '7/5',
      ficha: [
        ['Tipo', 'Esquicio de renders'],
        ['Fecha', '30.11.2025'],
        ['Duración', '[3 horas]'],
        ['Programas', 'SketchUp / D5 Render']
      ],
      texto: [
        'Este proyecto es un esquicio de renderizado con un límite de 3 horas. La búsqueda fue *generar un material board y aplicarlo en dos espacios* dentro de ese tiempo.',
        'La madera oscura y el piso herringbone arman la base, el acero y el lino la aclaran, y el celeste es el acento que marca los dos espacios.',
        'La cocina y el dormitorio son ambientes distintos, pero se leen como parte de la misma casa.'
      ],
      fotos: [
        { src: 'img/esquicio-cocina.jpg', pie: 'Cocina' },
        {
          src: 'img/esquicio-material-board.jpg', pie: 'Material board', fondoBlanco: true,
          materiales: [
            ['Madera oscura veteada', 'Muebles', 20.8, 15.1, 'claro'],
            ['Pintura color crudo', 'Paredes', 32.9, 8.6],
            ['Acero inoxidable arenado', 'Mesada y salpicadero', 80.6, 23.6],
            ['Madera herringbone', 'Piso', 55.4, 57.3, 'claro'],
            ['Lino natural', 'Ropa de cama', 12.9, 69.1],
            ['Lino tostado', 'Cortinas', 17.1, 74.3, 'claro'],
            ['Esterilla', 'Respaldo de la silla', 78.9, 15.1],
            ['Laca celeste', 'Banqueta y tiradores', 47.6, 35.4],
            ['Metal negro', 'Apliques', 60.1, 38]
          ]
        },
        { src: 'img/esquicio-dormitorio.jpg', pie: 'Dormitorio' }
      ]
    },
    {
      id: 'set-de-mobiliario', nombre: 'Set de mobiliario', dato: 'Showcase', fecha: '31.12.2026', forma: '16/9',
      ficha: [
        ['Tipo', 'Esquicio / Showcase de mobiliario'],
        ['Fecha', '31.12.2026'],
        ['Duración', '[2 horas]'],
        ['Programas', 'Rhino / D5 Render']
      ],
      texto: [
        'Este proyecto es un esquicio de showcase de mobiliario. *El set se diseñó desde cero, a partir de una estética establecida previamente*: cuero y chapa plegada de acero inoxidable.',
        'Son tres piezas: un sofá de dos cuerpos, uno individual y una mesa ratona. Las tres comparten la misma base, una caja de inoxidable sobre patas cilíndricas. En los sofás, el respaldo es un rollo de cuero acanalado que se sostiene con pletinas y tornillos a la vista.',
        'Una vez diseñado el mobiliario, se armó el lugar para mostrarlo: un espacio brutalista de hormigón, tan pesado y directo como las piezas.'
      ],
      fotos: [
        { src: 'img/mobiliario-conjunto.jpg', pie: 'Set completo' },
        { src: 'img/mobiliario-espacio.jpg', pie: 'Espacio' },
        { src: 'img/mobiliario-detalle.jpg', pie: 'Detalle' },
        { video: 'img/mobiliario-showcase.mp4', src: 'img/mobiliario-video.jpg', pie: 'Showcase' }
      ]
    },
    { id: 'side-3', nombre: 'Side project 3', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/4', fotos: [] },
    { id: 'side-4', nombre: 'Side project 4', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/2', fotos: [] }
  ]
};

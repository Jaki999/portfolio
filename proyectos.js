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
        ['Programas', 'SketchUp / D5 Render']
      ],
      texto: [
        'La búsqueda fue armar un mundo: *un material board, dos espacios y tres horas de límite.*',
        'La cocina y el dormitorio son ambientes distintos que salen del mismo material board. La madera oscura y el piso espigado arman la base, el acero y el lino la aclaran, y el celeste queda como acento.',
        'La luz entra baja y de costado en las dos escenas, para que se note la textura de cada material y los dos espacios se lean como parte de la misma casa.'
      ],
      fotos: [
        { src: 'img/esquicio-cocina.jpg', pie: 'Cocina' },
        {
          src: 'img/esquicio-material-board.jpg', pie: 'Material board', fondoBlanco: true,
          materiales: [
            ['Madera oscura veteada', 'Muebles', 20.8, 15.1, 'claro'],
            ['Pintura color crudo', 'Paredes', 32.9, 8.6],
            ['Acero inoxidable arenado', 'Mesada y salpicadero', 80.6, 23.6],
            ['Madera espigada', 'Piso', 55.4, 57.3, 'claro'],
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
    { id: 'side-2', nombre: 'Side project 2', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '4/3', fotos: [] },
    { id: 'side-3', nombre: 'Side project 3', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/4', fotos: [] },
    { id: 'side-4', nombre: 'Side project 4', dato: 'Tipo de proyecto', fecha: 'DD.MM.AAAA', texto: 'Qué es y por qué lo hiciste, en una o dos oraciones.', forma: '3/2', fotos: [] }
  ]
};

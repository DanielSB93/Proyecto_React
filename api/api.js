// API con Node.js puro: solo uso el módulo 'http', que viene incluido en Node (no hay que instalar nada)
import http from 'http';

// DATOS: los estudiantes de la clase.
// Están en memoria: si los cambio, tengo que reiniciar la API.
const usuarios = [
  {
    id: 1,
    nombre: 'Daniel',
    apellidos: 'Sánchez Bartolomé',
    urlImagen: 'https://i.pravatar.cc/150?img=3',
    fechaNacimiento: '1993-04-30',
    email: 'daniel.sanchez@ejemplo.com'
  },
  {
    id: 2,
    nombre: 'Hector',
    apellidos: 'Reyes Medina',
    urlImagen: 'https://i.pravatar.cc/150?img=4',
    fechaNacimiento: '2004-08-21',
    email: 'hector.reyes@ejemplo.com'
  },
  {
    id: 3,
    nombre: 'Adrian Alejandro',
    apellidos: 'Rodriguez Machado',
    urlImagen: 'https://i.pravatar.cc/150?img=5',
    fechaNacimiento: '2003-12-09',
    email: 'adrian.rodriguez@ejemplo.com'
  },
  {
    id: 4,
    nombre: 'Adrian',
    apellidos: 'Pueyo Bernardini',
    urlImagen: 'https://i.pravatar.cc/150?img=6',
    fechaNacimiento: '1999-11-10',
    email: 'adrian.pueyo@ejemplo.com'
  },
  {
    id: 5,
    nombre: 'Artem',
    apellidos: 'Zimiz Litvak',
    urlImagen: 'https://i.pravatar.cc/150?img=7',
    fechaNacimiento: '2007-10-27',
    email: 'artem.zimiz@ejemplo.com'
  },
  {
    id: 6,
    nombre: 'Adrian',
    apellidos: 'Clestrín Corrales',
    urlImagen: 'https://i.pravatar.cc/150?img=8',
    fechaNacimiento: '2002-10-19',
    email: 'adrian.clestrin@ejemplo.com'
  },
  {
    id: 7,
    nombre: 'Marcos',
    apellidos: 'Villagómez Escaño',
    urlImagen: 'https://i.pravatar.cc/150?img=9',
    fechaNacimiento: '2002-06-21',
    email: 'marcos.villagomez@ejemplo.com'
  },
  {
    id: 8,
    nombre: 'Manuel',
    apellidos: 'Loren Ferrer',
    urlImagen: 'https://i.pravatar.cc/150?img=10',
    fechaNacimiento: '2006-10-17',
    email: 'manuel.loren@ejemplo.com'
  },
  {
    id: 9,
    nombre: 'Ana',
    apellidos: 'Picazo Seral',
    urlImagen: 'https://i.pravatar.cc/150?img=11',
    fechaNacimiento: '1998-01-04',
    email: 'ana.picazo@ejemplo.com'
  },
  {
    id: 10,
    nombre: 'Laura',
    apellidos: 'Royo Latorre',
    urlImagen: 'https://i.pravatar.cc/150?img=12',
    fechaNacimiento: '1997-07-09',
    email: 'laura.royo@ejemplo.com'
  }
];

// SERVIDOR: esta función se ejecuta cada vez que llega una petición.
//   req = la petición (qué me piden: método y ruta)
//   res = la respuesta (lo que voy a enviar)
const server = http.createServer((req, res) => {

  // Permite las peticiones desde el frontend en el puerto 5173
    // CORS: el cliente (puerto 5173) y la API (puerto 3000) son orígenes distintos.
    // Sin estas cabeceras, el navegador bloquearía la respuesta.
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');  // quién puede leer mis datos
  res.setHeader('Access-Control-Allow-Methods', 'GET');                   // qué métodos acepto
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');          // qué cabeceras acepto (tipo de contenido)

    // El navegador a veces pregunta antes con OPTIONS "¿tengo permiso?".
    // Respondo 204 (vale, sin contenido) y termino con return.
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

    // RUTA: GET /api/usuarios -> devuelvo la lista
  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

// Enciendo el servidor en el puerto 3000 y se queda esperando peticiones
server.listen(3000, () => {
  console.log('Servidor API muy sencillo en http://localhost:3000');
});
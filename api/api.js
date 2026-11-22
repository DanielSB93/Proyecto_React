// Importas el módulo 'http' usando sintaxis ES Modules
import http from 'http';

// Defines un pequeño array con usuarios de clase
const usuarios = [
  {
    id: 1,
    nombre: 'Daniel',
    apellidos: 'Sánchez Bartolomé',
    urlImagen: 'https://i.pravatar.cc/150?img=3',
    fechaNacimiento: '1993-04-30'
  },
  {
    id: 2,
    nombre: 'Hector',
    apellidos: 'Reyes Medina',
    urlImagen: 'https://i.pravatar.cc/150?img=4',
    fechaNacimiento: '2004-08-21'
  },
  {
    id: 3,
    nombre: 'Adrian Alejandro',
    apellidos: 'Rodriguez Machado',
    urlImagen: 'https://i.pravatar.cc/150?img=5',
    fechaNacimiento: '2003-12-09'
  },
  {
    id: 4,
    nombre: 'Adrian',
    apellidos: 'Pueyo Bernardini',
    urlImagen: 'https://i.pravatar.cc/150?img=6',
    fechaNacimiento: '1999-11-10'
  },
  {
    id: 5,
    nombre: 'Artem',
    apellidos: 'Zimiz Litvak',
    urlImagen: 'https://i.pravatar.cc/150?img=7',
    fechaNacimiento: '2007-10-27'
  },
  {
    id: 6,
    nombre: 'Adrian',
    apellidos: 'Clestrín Corrales',
    urlImagen: 'https://i.pravatar.cc/150?img=8',
    fechaNacimiento: '2002-10-19'
  },
  {
    id: 7,
    nombre: 'Marcos',
    apellidos: 'Villagómez Escaño',
    urlImagen: 'https://i.pravatar.cc/150?img=9',
    fechaNacimiento: '2002-06-21'
  },
  {
    id: 8,
    nombre: 'Manuel',
    apellidos: 'Loren Ferrer',
    urlImagen: 'https://i.pravatar.cc/150?img=10',
    fechaNacimiento: '2006-10-17'
  },
  {
    id: 9,
    nombre: 'Ana',
    apellidos: 'Picazo Seral',
    urlImagen: 'https://i.pravatar.cc/150?img=11',
    fechaNacimiento: '1998-01-04'
  },
  {
    id: 10,
    nombre: 'Laura',
    apellidos: 'Royo Latorre',
    urlImagen: 'https://i.pravatar.cc/150?img=12',
    fechaNacimiento: '1997-07-09'
  }
];

// Crea el servidor HTTP con soporte básico para CORS
const server = http.createServer((req, res) => {
  // Permite las peticiones desde el frontend en el puerto 5173
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:5173');
  res.setHeader('Access-Control-Allow-Methods', 'GET');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'GET' && req.url === '/api/usuarios') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(usuarios));
  } else {
    res.writeHead(404);
    res.end('No encontrado');
  }
});

// El servidor escucha en el puerto 3000
server.listen(3000, () => {
  console.log('Servidor API muy sencillo en http://localhost:3000');
});
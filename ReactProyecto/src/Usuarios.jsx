// Importas useState para gestionar el estado
import { useState } from 'react';
import { Cargador, Encabezado, ListarUsuarios } from 'usuarios-componentes';

// Componente principal muy sencillo en el que importamos el resto de componentes.
// Podriamos copiar y pegar esto en App.jsx y obviar este componente
function Usuarios() {
  // Aquí vas a guardar la lista de usuarios que llega de la API
  const [usuarios, setUsuarios] = useState([]);

  // Render del componente
  return (
    <div>
    {/* EncabezadoI */}
      <Encabezado/>

      {/* Botón para cargar la información desde la API */}
      <Cargador setUsuarios={setUsuarios}/>

      {/* Lista con los usuarios que has recibido */}
      <ListarUsuarios usuarios={usuarios}/>
    </div>
  );
}

export default Usuarios;
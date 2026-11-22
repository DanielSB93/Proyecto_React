
import Boton from "./Boton.jsx";

/*
    Componente que carga los usuarios cuando se pulsa el boton
    Le pasamos como PROP la funcion setUsuarios de su padre para que al cargar los datos,
    se actualicen los datos y se dibuje la tabla

    Hacemos una peticion GET a la api con fetch
*/
export default function Cargador({ setUsuarios }) {
    function cargarUsuarios() {
        // Petición GET a la API en Node.js
        fetch('http://localhost:3000/api/usuarios')
            // Convierte los dats que recibe de JSON a un array de JavaScript
            .then(res => res.json())
            // Llamamos a setUsuarios con los datos: actualiza el estado del padre
            .then(datos => { setUsuarios(datos) });
    }

    return(
        <Boton onClick={cargarUsuarios}/>
    )


}
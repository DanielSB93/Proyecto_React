
/*
    Componente para crear la tabla con los usuarios
    Le pasamos de PROP la lista con los usuarios que por defecto esta vacia.

    Si esta vacia mostramos un mensaje y si tiene datos creamos una tabla para
    mostrar los datos de forma ordenada

*/
export default function ListarUsaurios({ usuarios = [] }) {

    if (usuarios.length === 0) {
        return (
            <p>Pulse el botón para cargar usuarios</p>
        )
    }
    return (
        <table >
            <thead>
                <tr>
                    <th>Foto</th>
                    <th>Nombre y Apellidos</th>
                    <th>Fecha Nacimiento</th>
                    <th>Email</th> 
                </tr>
            </thead>
            <tbody >
                {/* El .map recorre el array y crea una fila por usuario; key identifica cada fila por su id */}
                {usuarios.map(u => (
                    <tr key={u.id}>
                        <td><img src={u.urlImagen} alt={`Foto de ${u.nombre}`} width="50" /></td>
                        <td>{u.nombre} {u.apellidos}</td>
                        <td>{u.fechaNacimiento}</td>
                        <td>{u.email}</td>  
                    </tr>
                ))}
            </tbody>
        </table>


    )
}
/*
    Componente que muestra el encabezado
    Podemos pasarle un PROP con el titulo pero por defecto es 'Listado de usuarios'
*/

export default function Encabezado({titulo = 'Listado de usuarios'}){
    return(
        <h1>{titulo}</h1>
    )
}
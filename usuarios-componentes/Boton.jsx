/*
    Componente con el boton que ejecuta una funcion cualquiera
    Le pasamos el PROP onClick. Por defecto esta vacia para evitar errores
    hace falta poner () => {} para expresar que por defecto es una funcion vacia
*/

export default function Boton({onClick = () => {}}) {
    return (
        <button onClick={onClick}>
            Mostrar usuarios
        </button>
    )

}
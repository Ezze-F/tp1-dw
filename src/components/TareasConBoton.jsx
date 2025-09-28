import React, {useState} from "react";

// Función para generar IDs únicos
const generarId = () => Date.now().toString(36) + Math.random().toString(36).substring(2, 9);

function TareasConBoton () {

    // Estado para las tareas ingresadas por el usuario (ahora serán objetos {id, nombre})
    const [tareas, setTareas] = useState([]); 

    // Estado para los textos ingresados en el input
    const [textoIngresado, setTextoIngresado] = useState(''); 
    
    // Manejador para agregar una nueva tarea
    const handleIngresarTarea = () => {
        if (textoIngresado.trim() === '') {
            alert('Ingrese una tarea que no sea vacía')
            return;
        }
        // Utilizo un generador de ID's porque en la teoría se menciona que es incorrecto utilizar el índice del array como key
        const nuevaTarea = {
            id: generarId(), // Se genera un ID único y estable
            nombre: textoIngresado.trim()
        }
        setTareas([...tareas, nuevaTarea]); // Seteado de la copia el listado tareas junto con la agregada
        setTextoIngresado(''); // Queda seteado textoIngresado con ''
    } 

    // Manejador para eliminar una tarea (ahora eliminará por ID)
    const handleEliminarTarea = (idAEliminar) => {
        // Se utiliza filter para obtener la lista sin el elemento por su ID
        const listaModificada = tareas.filter(tarea => tarea.id !== idAEliminar); // Toda la lista sin el elemento con la idAEliminar
        setTareas(listaModificada); // Queda seteada la lista de tareas sin el elemento
    }
    
    return (
        <div style={{textAlign: 'center', border: '1px solid orange', borderRadius: '2px', padding: '20px', maxWidth: '500px', margin: '30px auto'}}>
            <h1
                style={{ color: 'white', backgroundColor: 'green'}}
            > Listado de tareas
            </h1>

            {/* Agregado de tareas */}
            <div>
                <input
                    type="text"
                    placeholder="Ingrese una nueva tarea..."
                    value={textoIngresado} 
                    onChange={(e) => setTextoIngresado(e.target.value)} // En cada cambio, el evento es seteado
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                            handleIngresarTarea(); // Llamada al manejador para ingresar una tarea
                        }
                    }}
                />
                <button
                    onClick={handleIngresarTarea} // Al hacer click sobre el botón "Ingresar tarea" se llama a  la función manejadora correspondiente
                    style={{ backgroundColor: 'green', color: 'white', fontWeight: 'bold'}}
                >
                    Ingresar tarea
                </button>
            </div>

            {/* Lista vacía o con elementos */}
            {tareas.length === 0 ? ( // Operador ternario
                <h3
                    style={{ color: 'blue'}}
                >
                    No hay elementos a mostrar
                </h3>
            ) : ( // Lado por el falso del operador ternario 
                <ul type='none'>
                    {/* Se iteramos y utiliza el ID como key */}
                    {tareas.map((tarea) => (
                        <li 
                            key={tarea.id} // Se utiliza el ID único como key
                            style={{ margin: '5px 0', border: '1px solid #5fb92aff', padding: '2px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}
                        > 
                            <span style={{flexGrow: 1}}>
                                Tarea: "{tarea.nombre}"
                            </span>

                            {/* Eliminación de elementos */}
                            <button
                                onClick = {() => handleEliminarTarea(tarea.id)} // Se llama al manejador para eliminar cuando se hace click
                                style={{ backgroundColor: 'red', color: 'white', marginLeft: '10px'}}
                            >
                               Eliminar tarea
                            </button>
                        </li>
                    ))} 
                </ul>
            )}            
        </div>
    )
}

export default TareasConBoton;
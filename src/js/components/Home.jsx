import React, { useState, useEffect } from "react";

const Home = () => {
    const [inputValue, setInputValue] = useState("");
    const [todos, setTodos] = useState([]);
    const username = "diegoluna";

    useEffect(() => {
        obtenerTareas();
    }, []);

    const obtenerTareas = async () => {
        try {
            const response = await fetch(`https://playground.4geeks.com/todo/users/${username}`);
            
            if (response.status === 404) {
                console.log("El usuario no existe. Creando usuario...");
                await crearUsuario();
                return;
            }

            if (!response.ok) throw new Error("Error al obtener las tareas");
            const data = await response.json();
          
            setTodos(data.todos || []);
        } catch (error) {
            console.error("Hubo un error en el GET:", error);
        }
    };

    const crearUsuario = async () => {
        try {
            const response = await fetch(`https://playground.4geeks.com/todo/users/${username}`, {
                method: "POST",
                headers: { "Content-Type": "application/json" }
            });
            if (response.ok) {
                console.log("Usuario creado con éxito.");
                obtenerTareas();
            }
        } catch (error) {
            console.error("Error creando el usuario:", error);
        }
    };

    const handleKeyDown = async (e) => {
        if (e.key === "Enter" && inputValue.trim() !== "") {
            const nuevaTarea = {
                label: inputValue.trim(),
                is_done: false
            };

            try {
                const response = await fetch(`https://playground.4geeks.com/todo/todos/${username}`, {
                    method: "POST",
                    body: JSON.stringify(nuevaTarea),
                    headers: { "Content-Type": "application/json" }
                });

                if (response.ok) {
                    setInputValue(""); 
                    obtenerTareas();  
                } else {
                    console.error("No se pudo agregar la tarea en el servidor");
                }
            } catch (error) {
                console.error("Error en el POST de la tarea:", error);
            }
        }
    };

    const handleDelete = async (todoId) => {
        try {
            const response = await fetch(`https://playground.4geeks.com/todo/todos/${todoId}`, {
                method: "DELETE"
            });

            if (response.ok) {
                obtenerTareas();
            } else {
                console.error("No se pudo eliminar la tarea en el servidor");
            }
        } catch (error) {
            console.error("Error en el DELETE de la tarea:", error);
        }
    };

    const limpiarTodasLasTareas = async () => {
        try {
            const response = await fetch(`https://playground.4geeks.com/todo/users/${username}`, {
                method: "DELETE"
            });

            if (response.ok) {
                console.log("Usuario y tareas limpiadas en el servidor.");
                setTodos([]);
                await crearUsuario();
            }
        } catch (error) {
            console.error("Error al limpiar las tareas:", error);
        }
    };

    return (
        <div className="container mt-5 text-center">
            <h1 className="todo-header">Todos</h1>
            <div className="todo-card shadow-sm mx-auto bg-white">
                <ul className="list-group list-group-flush text-start">
                    
                    <li className="list-group-item p-0">
                        <input
                            type="text"
                            className="form-control border-0 px-4 py-3"
                            placeholder="What needs to be done?"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            onKeyDown={handleKeyDown}
                        />
                    </li>
                    
                    {todos.length === 0 ? (
                        <li className="list-group-item px-4 py-3 text-muted">
                            There are not todo, add todo
                        </li>
                    ) : (
                        todos.map((todo) => (
                            <li key={todo.id} className="list-group-item d-flex justify-content-between align-items-center todo-item px-4 py-3">
                                {todo.label}
                                <i
                                    className="fas fa-times text-danger delete-icon"
                                    onClick={() => handleDelete(todo.id)}
                                ></i>
                            </li>
                        ))
                    )}
                    
                    <li className="list-group-item todo-footer d-flex justify-content-between align-items-center text-muted small px-3 py-2">
                        <span>
                            {todos.length} item{todos.length !== 1 ? 's' : ''} left
                        </span>
                        <button 
                            className="btn btn-danger btn-sm py-0 px-2"
                            onClick={limpiarTodasLasTareas}
                        >
                            Clear all
                        </button>
                    </li>
                    
                </ul>
            </div>
        </div>
    );
};

export default Home;
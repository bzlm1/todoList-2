import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  // 1. Cargar tareas desde localStorage al iniciar
  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem('my_todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });

  const [inputValue, setInputValue] = useState('');

  // 2. Guardar en localStorage cada vez que 'todos' cambie
  useEffect(() => {
    localStorage.setItem('my_todos', JSON.stringify(todos));
  }, [todos]);

  // 3. Agregar nueva tarea
  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim() !== '') {
      setTodos([...todos, { text: inputValue.trim(), completed: false }]);
      setInputValue(''); // Limpiar el input
    }
  };

  // 4. Marcar como completada
  const toggleComplete = (index) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  // 5. Eliminar tarea
  const deleteTodo = (index) => {
    const newTodos = todos.filter((_, i) => i !== index);
    setTodos(newTodos);
  };
  return (
    <>
      <div className="container">
        <h1>Mis Tareas</h1>
        <form id="todo-form" onSubmit={handleSubmit}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Añadir nueva tarea..."
            autoComplete="off"
            required
          />
          <button type="submit">Agregar</button>
        </form>

        <ul id="todo-list">
          {todos.map((todo, index) => (
            <li key={index} className={todo.completed ? 'completed' : ''}>
              <span onClick={() => toggleComplete(index)}>{todo.text}</span>
              <button className="delete-btn" onClick={() => deleteTodo(index)}>
                X
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}

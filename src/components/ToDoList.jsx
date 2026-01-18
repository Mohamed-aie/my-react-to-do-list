import React, { useState } from 'react';

function ToDoList() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  // Ajouter une tâche
  const add = () => {
  
  setTasks([...tasks, 
    {
      id: Date.now(), 
      text: input, 
      done: false
    }
  ]);
  setInput("");
};

  // Rayer / Dérayer
  const toggle = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  };

  // Supprimer
  const remove = (id) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  return (
    <div>
      <h1> To-Do List</h1>
      
      <input 
        value={input} 
        onChange={(e) => setInput(e.target.value)} 
        placeholder="Ajouter une tâche..."
      />
      <button onClick={add}>Ajouter</button>
        <ul>
        {tasks.map(t => (
            <li key={t.id}>
            <span 
                onClick={() => toggle(t.id)} 
                style={t.done ? { textDecoration: 'line-through' } : {}}
            >
                {t.text}
            </span>
            <button onClick={() => remove(t.id)}>Supprimer</button>
        </li>
        ))}
        </ul>
    </div>
  );
}

export default ToDoList;

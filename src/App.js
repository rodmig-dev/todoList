import React, { useState } from "react"
import TodoList from "./components/TodoList"

//Componente principal da aplicação
export default function App(){
  // Var de estado que guarda a lista de tarefas
  const [todos, setTodos] = useState([]);
  // Var de estado que guarda o input da tarefa
  const[newTask, setNewTask] = useState("");

  //Função que adiciona uma nova tarefa na lista de tarefa
  const addTask = () => {
    if (newTask.trim() === "") return;
    //
    const newTodo = {id: Date.now(), text: newTask}

    // Atualiza a lista armazenada em 'todos'

    setTodos([...todos, newTodo])

  } 
}
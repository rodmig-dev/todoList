import React, { useState } from "react"
import TodoList from "./components/TodoList"

//Componente principal da aplicação
export default function App(){
  // Var de estado que guarda a lista de tarefas
  const [todos, setTodos] = useState([]);
  // Var de estado que guarda o input da tarefa
  const[newTask, setNewTask] = useState("");
  const[datadia, setDataDia] = useState("");
  const[hora, setHora] = useState("");
  const[visivel, setVisivel] = useState(true);

  //Função que adiciona uma nova tarefa na lista de tarefa
  const addTask = () => {
    if (newTask.trim() === "") return;
    //
    const newTodo = {
      id: Date.now(), 
      text: newTask,
      date: datadia,
      hora: hora,
    }

    // Atualiza a lista armazenada em 'todos'

    setTodos([...todos, newTodo]);
    //limpando o campo de tarefa
    setNewTask("");
  };

  //Função que remove uma tarefa pelo ID
  const removeTask = (id) => {
    //removendo uma tarefa atarvés de filtragem
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  //
  return(
    <div style={styles.container}>
      <h1>Minha ToDo List</h1>
      <div style={styles.container}>

        <input 
          type="date"
          placeholder="Entre com uma data"
          value={datadia}
          onChange={(e) => setDataDia(e.target.value)}
          style={styles.inputdh} 
        />

        <input 
          type="time"
          placeholder="Entre com a hora!"
          value={hora}
          onChange={(e) => setHora(e.target.value)}
          style={styles.input} 
        />

        <input 
          type="text"
          placeholder="Digite uma nova tarefa"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          style={styles.input} 
        />
        <button onClick={addTask} style={styles.button}>Adicionar</button>
        <button onClick={() => setVisivel(!visivel)} style={styles.button}>Display</button>
      </div>
      <div>
        {/*Não é possível fazer um if dentro do Div*/}
        {visivel && <TodoList todos = {todos} removeTask ={removeTask}/>}
        
      </div>
    </div>
  )

}
const styles = {
  container: {maxWidth:"600px", margin: "50px auto", textAlign: "center", 
    fontFamilt: "Arial, sans-serif"},
  inputdh: {padding:"10px", width:"39%", marginRight:"5px", 
    borderRadius: "10px"},
  input: {padding:"10px", width:"70%", marginRight:"5px"},
  button: {padding: "10px", cursor: "pointer"}
  }
  

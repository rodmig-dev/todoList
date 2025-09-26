import React from "react";
import TodoItem from "./TodoItem";
import { keyboard } from "@testing-library/user-event/dist/keyboard";

// Componente TodoList que recebe alista de tarefas para mostrar

export default function TodoList({todos, removeTask}){
    return(
        <ul style={styles.list}>
            {todos.map((todo) => (
                <TodoItem key = {todo.id} todo={todo} removeTask={removeTask}/>
            ))}
        </ul>
    )
}

const styles = {
    list: {
        listStyle: "none",
        padding: "0px"
    }
}
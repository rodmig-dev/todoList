import React from 'react'

export default function TodoItem({todo, removeTask}){
    return(
        <li style={styles.item}>
            {todo.date} --- {todo.hora} --- {todo.text} --
            <button style={styles.button} onClick={() => removeTask(todo.id)}>Delete</button>
        </li>
    )
}

const styles = {
    item :{
        padding: "10px",
        border: "1px solid #ccc",
        background: "red",
        borderRadius: "15px",
        display: "flex",
        justifycontent: "space-between",
        alignitens: "center",
    } ,
    button: {
        background: "red",
        color: "white",
        border: "none",
        padding: "5px",
        cursor: "pointer",
        borderRadius: "5px",

    },
}; 

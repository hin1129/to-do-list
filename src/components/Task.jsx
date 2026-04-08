import React from 'react'

const Task = ({ toDo, handleCompleteTask, handleDeleteTask }) => {
    const description = toDo.description
    const completed = toDo.completed

    return (
        <div>
            <p> {description}</p>
            <button onClick={() => handleCompleteTask(toDo.id)}>
                {completed === true ? "completed" : "not completed"}
            </button>

            <button onClick={() => handleDeleteTask(toDo.id)}>
                delete
            </button>
        </div>
    )
}

export default Task
import React from 'react'

const Task = ({ toDo, handleCompleteTask }) => {
    const description = toDo.description
    const completed = toDo.completed

    return (
        <div>
            <p> {description}</p>
            <button onClick={() => handleCompleteTask(toDo.id)}>
                {completed === true ? "completed" : "not completed"}
            </button>
        </div>
    )
}

export default Task
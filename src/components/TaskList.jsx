import React from 'react'
import { useState } from 'react';
import Task from './Task';

const TaskList = () => {
    const [toDoTask, setToDoTask] = useState("")
    const [toDoList, setToDoList] = useState([
        { id: 1, description: "test1", completed: false }, { id: 2, description: "test2", completed: false }
    ])

    const handleToDo = (e) => {
        const newToDo = e.target.value
        setToDoTask(newToDo)
    }

    const handleAddToDo = (e) => {
        e.preventDefault()

        const newToDoTask = {
            id: Date.now(),
            description: toDoTask,
            completed: false
        }
        setToDoList((previousItems) => [...previousItems, newToDoTask])
        setToDoTask("")
    }

    const handleCompleteTask = (id) => {
        setToDoList(previousItems => (
            previousItems.map(currentTask => (
                currentTask.id === id ?
                    { ...currentTask, completed: !currentTask.completed } :
                    currentTask
            ))
        ))
    }

    const handleDeleteTask = (id) => {
        setToDoList((previousItems => {
            return previousItems.filter((currentTask) => currentTask.id !== id)
        }))
    }

    return (
        <div>
            <form onSubmit={handleAddToDo}>
                <input type='text' value={toDoTask} onChange={handleToDo} />

                <button>submit</button>
            </form>

            {toDoList.map(currentToDo => (
                <>
                    {/* <p >{currentToDo.description}</p> */}
                    <Task
                        toDo={currentToDo}
                        key={currentToDo.id}
                        handleCompleteTask={handleCompleteTask}
                        handleDeleteTask={handleDeleteTask}
                    />
                </>
            ))}

        </div>
    )
}

export default TaskList
import "./App.css";
import { useState } from "react";
import { Task } from "./components/Task";

function App() {
  const [todoList, setTodoList] = useState([]);
  const [newTask, setNewTask] = useState("");

  const handleChange = (event) => setNewTask(event.target.value);

  const addTask = () => {
    if (!newTask.trim()) return; 
    const task = {
      id: todoList.length === 0 ? 1 : todoList[todoList.length - 1].id + 1,
      taskName: newTask.trim(),
      completed: false,
    };
    setTodoList([...todoList, task]);
    setNewTask("");
  };
  const toggleComplete = (id) => {
    setTodoList(
      todoList.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };
  const removeTask = (id) => {
    setTodoList(todoList.filter((task) => task.id !== id));
  };

  return (
    <div className="App bg-stone-700 min-h-screen text-white p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-green-200">
        task list
      </h1>

      <div className="flex justify-center mb-6">
        <input
          value={newTask}
          onChange={handleChange}
          placeholder="Digite uma tarefa..."
          className="w-64 text-black bg-stone-200 border font-semibold border-green-800 rounded-lg py-2 px-4 focus:outline-none focus:ring-2 focus:ring-green-600 mr-3"
        />
        <button
          onClick={addTask}
          className="bg-green-600 hover:bg-green-800 text-white font-bold py-2 px-4 rounded-lg transition-transform hover:scale-105"
        >
          add task
        </button>
      </div>

      <div className="list max-w-md mx-auto">
        {todoList.length === 0 ? (
          <p className="text-center text-stone-300 italic">
            Nenhuma tarefa ainda...
          </p>
        ) : (
          todoList.map((task) => (
            <Task
              key={task.id}
              taskName={task.taskName}
              id={task.id}
              removeTask={removeTask}
              toggleComplete={toggleComplete}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;

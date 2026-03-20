import React, { useRef, useState, useEffect } from 'react'
import todo_icon from '../assets/todo_icon.png'
import TodoItems from '../components/TodoItems'

const Todo = () => {

  const [todoList, setTodoList] = useState(
    localStorage.getItem("todos")
      ? JSON.parse(localStorage.getItem("todos"))
      : []
  );

  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [priority, setPriority] = useState("medium"); 

  const inputRef = useRef();

  // ADD / UPDATE
  const add = () => {
    const inputText = inputRef.current.value.trim();

    if (inputText === "") return;

    if (editingId !== null) {
      setTodoList((prev) =>
        prev.map((todo) =>
          todo.id === editingId
            ? { ...todo, text: inputText, priority: priority }
            : todo
        )
      );
      setEditingId(null);
    } else {
      const newTodo = {
        id: Date.now(),
        text: inputText,
        isComplete: false,
        priority: priority, 
        time: new Date().toLocaleTimeString()
      };
      setTodoList((prev) => [...prev, newTodo]);
    }

    inputRef.current.value = "";
  };

  // DELETE
  const deleteTodo = (id) => {
    setTodoList((prev) =>
      prev.filter((todo) => todo.id !== id)
    );
  };

  // TOGGLE
  const toggle = (id) => {
    setTodoList((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, isComplete: !todo.isComplete }
          : todo
      )
    );
  };

  // EDIT
  const editTodo = (id) => {
    const todoToEdit = todoList.find((todo) => todo.id === id);
    inputRef.current.value = todoToEdit.text;
    setEditingId(id);
  };

  // FILTER
  const filteredTodos = todoList.filter((todo) => {
    if (filter === "active") return !todo.isComplete;
    if (filter === "completed") return todo.isComplete;
    return true;
  });

  // LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todoList));
  }, [todoList]);

  return (
    
      <div className="bg-white w-11/12 max-w-md p-6 rounded-2xl shadow-2xl">

        {/* HEADER */}
        <div className="bg-gradient-to-r from-purple-600 to-orange-400 p-4 rounded-xl shadow mb-4">
          <div className='flex items-center gap-3'>
            <img className='w-10' src={todo_icon} alt='' />
            <h1 className='text-2xl font-bold text-white'>To-Do List</h1>
          </div>

          <p className="text-white text-sm mt-1">
            Total: {todoList.length} | Completed: {todoList.filter(t => t.isComplete).length}
          </p>
        </div>

        {/* INPUT */}
        <div className='flex items-center mb-3 bg-gray-100 rounded-full overflow-hidden'>
          <input
            ref={inputRef}
            onKeyDown={(e) => e.key === "Enter" && add()}
            className='flex-1 h-12 pl-5 outline-none bg-transparent'
            type="text"
            placeholder='✨ Add your task...'
          />

          <button
            onClick={add}
            className='bg-gradient-to-r from-orange-500 to-pink-500 px-5 h-12 text-white font-semibold'
          >
            {editingId !== null ? "UPDATE" : "ADD +"}
          </button>
        </div>

        {/* PRIORITY SELECTOR */}
        <div className="flex gap-2 mb-3 justify-center">

          <button
            onClick={() => setPriority("low")}
            className={`px-3 py-1 rounded ${priority === "low" ? "bg-green-500 text-white" : "bg-gray-200"}`}
          >
            Low
          </button>

          <button
            onClick={() => setPriority("medium")}
            className={`px-3 py-1 rounded ${priority === "medium" ? "bg-yellow-500 text-white" : "bg-gray-200"}`}
          >
            Medium
          </button>

          <button
            onClick={() => setPriority("high")}
            className={`px-3 py-1 rounded ${priority === "high" ? "bg-red-500 text-white" : "bg-gray-200"}`}
          >
            High
          </button>

        </div>

        {/* FILTER */}
        <div className="flex gap-2 mb-3 justify-center">
          <button onClick={() => setFilter("all")} className="px-3 py-1 bg-gray-200 rounded">All</button>
          <button onClick={() => setFilter("active")} className="px-3 py-1 bg-blue-400 text-white rounded">Active</button>
          <button onClick={() => setFilter("completed")} className="px-3 py-1 bg-green-400 text-white rounded">Done</button>
        </div>

        {/* LIST */}
        <div>
          {filteredTodos.map((item) => (
            <TodoItems
              key={item.id}
              text={item.text}
              id={item.id}
              isComplete={item.isComplete}
              deleteTodo={deleteTodo}
              toggle={toggle}
              editTodo={editTodo}
              priority={item.priority}
              time={item.time}
            />
          ))}
        </div>

        {/* CLEAR ALL */}
        <button
          onClick={() => setTodoList([])}
          className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
        >
          Clear All Tasks
        </button>

      </div>
    
  )
}

export default Todo
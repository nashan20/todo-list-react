import React, { useRef, useState, useEffect } from 'react';
import todo_icon from '../assets/todo_icon.png';
import TodoItems from '../components/TodoItems';
import axios from "axios";

const Todo = () => {

  const [todoList, setTodoList] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [filter, setFilter] = useState("all");
  const [priority, setPriority] = useState("medium");
  const [search, setSearch] = useState("");

  const inputRef = useRef();
  const token = localStorage.getItem("token");

  // Protect Route
  useEffect(() => {
    if (!token) {
      window.location.href = "/login";
    }
  }, []);

  // Fetch Todos
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/todos", {
        headers: { Authorization: token }
      });
      setTodoList(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (token) fetchTodos();
  }, [token]);

  // Add / Edit
  const add = async () => {
    const inputText = inputRef.current.value.trim();
    if (!inputText) return;

    try {
      if (editingId !== null) {
        await axios.put(
          `http://localhost:5000/api/todos/edit/${editingId}`,
          { text: inputText, priority },
          { headers: { Authorization: token } }
        );
        setEditingId(null);
      } else {
        await axios.post(
          "http://localhost:5000/api/todos",
          {
            text: inputText,
            isComplete: false,
            priority,
            time: new Date().toLocaleTimeString()
          },
          { headers: { Authorization: token } }
        );
      }

      fetchTodos();
      inputRef.current.value = "";

    } catch (error) {
      console.log(error);
    }
  };

  // Delete
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:5000/api/todos/${id}`, {
      headers: { Authorization: token }
    });
    fetchTodos();
  };

  // Toggle
  const toggle = async (id) => {
    await axios.put(`http://localhost:5000/api/todos/${id}`, {}, {
      headers: { Authorization: token }
    });
    fetchTodos();
  };

  // Edit
  const editTodo = (id) => {
    const todoToEdit = todoList.find((t) => t._id === id);
    inputRef.current.value = todoToEdit.text;
    setEditingId(id);
  };

  // Clear All
  const clearAll = async () => {
    await axios.delete("http://localhost:5000/api/todos/all", {
      headers: { Authorization: token }
    });
    fetchTodos();
  };

  // Filter
  const filteredTodos = todoList
    .filter((todo) => {
      if (filter === "active") return !todo.isComplete;
      if (filter === "completed") return todo.isComplete;
      return true;
    })
    .filter((todo) =>
      todo.text.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-6">

      {/* Logout */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/login";
        }}
        className="mb-4 bg-gradient-to-r from-purple-500 to-orange-500 text-white px-4 py-1 rounded"
      >
        Logout
      </button>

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

      {/* SEARCH */}
      <input
        type="text"
        placeholder="🔍 Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full mb-4 px-3 py-2 rounded bg-gray-100 outline-none"
      />

      {/* INPUT */}
      <div className='flex items-center mb-4 bg-gray-100 rounded-full overflow-hidden'>
        <input
          ref={inputRef}
          onKeyDown={(e) => e.key === "Enter" && add()}
          className='flex-1 h-12 pl-5 outline-none bg-transparent'
          type="text"
          placeholder='✨ Add your task...'
        />

        <button
          onClick={add}
          className='bg-gradient-to-r from-orange-500 to-purple-500 px-6 h-12 text-white font-semibold'
        >
          {editingId !== null ? "UPDATE" : "ADD +"}
        </button>
      </div>

      {/* PRIORITY */}
      <div className="flex gap-2 mb-4 justify-center">
        {["low", "medium", "high"].map((p) => (
          <button
            key={p}
            onClick={() => setPriority(p)}
            className={`px-3 py-1 rounded ${
              priority === p
                ? p === "low"
                  ? "bg-green-500 text-white"
                  : p === "medium"
                  ? "bg-yellow-500 text-white"
                  : "bg-red-500 text-white"
                : "bg-gray-200"
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {/* FILTER */}
      <div className="flex gap-2 mb-4 justify-center">
        <button onClick={() => setFilter("all")} className="px-3 py-1 bg-gray-200 rounded">All</button>
        <button onClick={() => setFilter("active")} className="px-3 py-1 bg-blue-400 text-white rounded">Active</button>
        <button onClick={() => setFilter("completed")} className="px-3 py-1 bg-green-400 text-white rounded">Done</button>
      </div>

      {/* LIST */}
      <div className="max-h-80 overflow-y-auto space-y-3 pr-2">
        {filteredTodos.map((item) => (
          <TodoItems
            key={item._id}
            id={item._id}
            text={item.text}
            isComplete={item.isComplete}
            deleteTodo={deleteTodo}
            toggle={toggle}
            editTodo={editTodo}
            priority={item.priority}
            time={item.time}
          />
        ))}
      </div>

      {/* CLEAR */}
      <button
        onClick={clearAll}
        className="mt-4 w-full bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition"
      >
        Clear all tasks
      </button>

    </div>
  );
};

export default Todo;
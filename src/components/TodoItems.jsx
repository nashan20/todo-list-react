import React from 'react'
import tick from '../assets/tick.png'
import not_tick from '../assets/not_tick.png'
import dlt from '../assets/dlt.png'
import edit_icon from '../assets/edit.png'

const TodoItems = ({
  text,
  id,
  isComplete,
  deleteTodo,
  toggle,
  editTodo,
  priority, 
  time = ""
}) => {

  // Priority Styles
  const priorityStyles = {
    high: {
      border: "border-red-500",
      badge: "bg-red-100 text-red-600",
      label: "HIGH"
    },
    medium: {
      border: "border-yellow-500",
      badge: "bg-yellow-100 text-yellow-600",
      label: "MEDIUM"
    },
    low: {
      border: "border-green-500",
      badge: "bg-green-100 text-green-600",
      label: "LOW"
    }
  };

  const current = priorityStyles[priority];

  return (
    <div
      className={`flex items-center my-3 gap-3 bg-gradient-to-r from-white to-slate-100 shadow-md p-4 rounded-xl border-l-4 ${current.border} hover:scale-[1.03] hover:shadow-xl transition-all duration-300`}
    >

      {/* LEFT SIDE */}
      <div
        onClick={() => toggle(id)}
        className='flex flex-1 items-center cursor-pointer'
      >
        <img
          src={isComplete ? tick : not_tick}
          alt=""
          className='w-7 hover:scale-110 transition'
        />

        <div className="ml-4">
          <p
            className={`text-[17px] font-medium ${
              isComplete
                ? "line-through text-gray-400"
                : "text-slate-800"
            }`}
          >
            {text}
          </p>

          {/* TIME */}
          {time && (
            <p className="text-xs text-gray-400 mt-1">
              ⏰ {time}
            </p>
          )}
          

          {/*  PRIORITY  */}
          <span className={`inline-block mt-1 px-2 py-[2px] text-xs rounded-full ${current.badge}`}>
            {current.label}
          </span>
        </div>
      </div>

      {/* RIGHT SIDE BUTTONS */}
      <div className="flex items-center gap-3">

        {/*  EDIT */}
        <img
          onClick={() => editTodo(id)}
          src={edit_icon}
          alt="edit"
          className="w-5 cursor-pointer hover:scale-125 transition"
        />

        {/*  DELETE */}
        <img
          onClick={() => deleteTodo(id)}
          src={dlt}
          alt=""
          className='w-5 cursor-pointer hover:scale-125 hover:rotate-12 transition'
        />

      </div>

    </div>
  )
}

export default TodoItems
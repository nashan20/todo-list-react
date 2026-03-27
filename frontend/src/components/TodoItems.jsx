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
      className={`flex items-center justify-between gap-3 
      bg-gradient-to-r from-white to-slate-100 
      shadow-sm p-3 rounded-xl border-l-4 ${current.border} 
      hover:shadow-md transition`}
    >

      {/* LEFT */}
      <div
        onClick={() => toggle(id)}
        className='flex flex-1 items-center gap-3 cursor-pointer min-w-0'
      >
        <img
          src={isComplete ? tick : not_tick}
          alt=""
          className='w-6 flex-shrink-0'
        />

        <div className="flex flex-col min-w-0">

          {/* TEXT */}
          <p
            className={`text-[15px] font-medium truncate ${
              isComplete
                ? "line-through text-gray-400"
                : "text-slate-800"
            }`}
          >
            {text}
          </p>

          {/* TIME + PRIORITY INLINE */}
          <div className="flex items-center gap-2 mt-1 flex-wrap">

            {time && (
              <span className="text-xs text-gray-400">
                ⏰ {time}
              </span>
            )}

            <span className={`px-2 py-[2px] text-xs rounded-full ${current.badge}`}>
              {current.label}
            </span>

          </div>
        </div>
      </div>

      {/* RIGHT */}
      <div className="flex items-center gap-2 flex-shrink-0">

        <img
          onClick={() => editTodo(id)}
          src={edit_icon}
          alt="edit"
          className="w-5 cursor-pointer hover:scale-110 transition"
        />

        <img
          onClick={() => deleteTodo(id)}
          src={dlt}
          alt=""
          className='w-5 cursor-pointer hover:scale-110 hover:rotate-6 transition'
        />

      </div>

    </div>
  )
}

export default TodoItems
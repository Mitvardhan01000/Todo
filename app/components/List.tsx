'use client'
import axios from 'axios'
import React, { useEffect, useState } from 'react'

type Todo = {
  _id: string;
  task: string;
  status: string;
};

const List = () => {

  const [todos, setTodos] = useState<Todo[]>([])

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const res = await axios.get('/api/todos')

        if (res.data.success) {
          setTodos(res.data.todos)
        }

      } catch (error) {
        console.log(error)
      }
    }

    fetchTodos()
  }, [])

  const handleDelete = async (id: string) => {
    try {
      const res = await axios.delete(`/api/todos?id=${id}`)

      if (res.data.success) {
        setTodos((prev) => prev.filter((todo) => todo._id !== id))
      }

    } catch (error) {
      console.log(error)
    }
  }

  return (
    <div className="w-full max-w-md mx-auto mt-6">
      {todos.length === 0 ? (
        <div className="bg-white shadow-md rounded-xl p-6 text-center border border-gray-200">
          <h2 className="text-gray-500 text-lg font-medium">
            No records
          </h2>
        </div>
      ) : (
        <div className="space-y-4">
          {todos.map((todo) => (
            <div
              key={todo._id}
              className="bg-white shadow-md rounded-xl p-4 flex items-center justify-between border border-gray-200"
            >
              <div>
                <h2 className="text-gray-800 font-semibold text-lg">
                  {todo.task}
                </h2>
                <p className="text-sm text-gray-500">
                  {todo.status}
                </p>
              </div>

              <button
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
                onClick={() => handleDelete(todo._id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default List
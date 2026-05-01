'use client'
import axios from 'axios'
import React, { useState } from 'react'

const Create = () => {
    
    const [task , setTask] = useState('')
    const [status , setStatus] = useState('pending')

    const handleAdd = async () => {

        try {

            const Data = await axios.post('api/todos',{task,status})

            if (Data.data.success){
                setTask('')
                setStatus('pending')
                window.location.reload()
            }

        } catch (error) {
            console.log(error)
        }
    }

  return (
    <div className="bg-gray-100 flex justify-center px-4 py-4">
      <div className="bg-white shadow-lg rounded-2xl p-3 flex items-center gap-3 w-fit">

        <h2 className="text-lg font-bold text-gray-800 whitespace-nowrap">
          Todo List
        </h2>

        <input
          placeholder="Add Todo"
          className="border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-black w-44"
          onChange={(e) => setTask(e.target.value)}
        />

        <select
          name="state"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-blue-500 text-black"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In-progress</option>
          <option value="complete">Complete</option>
        </select>

        <button className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition whitespace-nowrap" onClick={handleAdd}>
          Add Todo
        </button>

      </div>
    </div>
  )
}

export default Create
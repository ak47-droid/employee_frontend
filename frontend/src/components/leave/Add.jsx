import React, { useState } from 'react'
import { useAuth } from '../../context/authContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const Add = () => {
    const {user} = useAuth()
    const [leave,setLeave] = useState({})

    const navigate = useNavigate()

  const handleChange = (e) => {
    const {name,value} = e.target 
    setLeave((prevState)=> ({...prevState, [name]: value}))
  }

  const handleSubmit = async(e)=>{
    e.preventDefault()
      try {
        const response = await axios.post(
          `http://localhost:5000/api/leave/add`,leave,
          {
            headers: {
              "Authorization": `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          navigate(`/employee-dashboard/leaves/${user._id}`)
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error)
        }
      }
  
  }

  return (
    <div className="p-6 bg-white min-h-screen">
      <h2 className="text-2xl font-bold text-orange-600 mb-6">Request for Leave</h2>

      <form className="space-y-6 max-w-xl" onSubmit={handleSubmit}>
        {/* Leave Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Leave Type</label>
          <select
            name="leaveType"
            onChange={handleChange}
            required
            className="w-full border border-orange-500 rounded px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300"
          >
            <option value="">Select Leave Type</option>
            <option value="Sick Leave">Sick Leave</option>
            <option value="Casual Leave">Casual Leave</option>
            <option value="Annual Leave">Annual Leave</option>
          </select>
        </div>

        {/* From and To Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
            <input
              type="date"
              name="startDate"
              onChange={handleChange}
              required
              className="w-full border border-orange-500 rounded px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
            <input
              type="date"
              name="endDate"
              onChange={handleChange}
              required
              className="w-full border border-orange-500 rounded px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            name="reason"
            placeholder="Reason"
            onChange={handleChange}
            className="w-full border border-orange-500 rounded px-4 py-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-300"
            rows="4"
          ></textarea>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition"
        >
          Request Leave
        </button>
      </form>
    </div>
  )
}

export default Add

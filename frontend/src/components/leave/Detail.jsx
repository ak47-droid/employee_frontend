import React, { useState, useEffect } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const Detail = () => {
  const { id } = useParams()
  const [leave, setLeave] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchLeave = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/leave/detail/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
          setLeave(response.data.leave)
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error)
        }
      }
    };
    fetchLeave();
  }, [id]);

  const changeStatus = async (id, status) => {
  try {
    const response = await axios.put(
      `http://localhost:5000/api/leave/${id}`,
      { status }, // wrap status in an object
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      }
    );
    if (response.data.success) {
      navigate(`/admin-dashboard/leaves`);
    }
  } catch (error) {
    console.error("Status Change Error:", error); // helpful for debugging
    if (error.response && !error.response.data.success) {
      alert(error.response.data.error);
    }
  }
};



  return (
    <>{leave? (
    <div className="max-w-5xl mx-auto px-4 py-10 mt-5">
      <h2 className="text-3xl font-bold text-center mb-10 text-gray-800">Leave Details</h2>
      
      <div className="bg-white shadow-md rounded-xl p-6 flex flex-col md:flex-row items-center gap-10">
        
        <div className="flex-shrink-0">
          <img
            src={`http://localhost:5000/${leave.employeeId.userId.profileImage}`}
            alt="Profile"
            className="rounded-full border-4 border-gray-200 w-60 h-60 object-cover"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          <div>
            <p className="text-sm text-gray-500">Name:</p>
            <p className="text-lg font-semibold text-gray-800">{leave.employeeId.userId.name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Employee ID:</p>
            <p className="text-lg font-semibold text-gray-800">{leave.employeeId.employeeId}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">LeaveType</p>
            <p className="text-lg font-semibold text-gray-800">{leave.leaveType}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Reason</p>
            <p className="text-lg font-semibold text-gray-800">{leave.reason}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Department:</p>
            <p className="text-lg font-semibold text-gray-800">{leave.employeeId.department?.dep_name}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">Start Date</p>
            <p className="text-lg font-semibold text-gray-800">{new Date(leave.startDate).toLocaleDateString()}</p>
          </div>

          <div>
            <p className="text-sm text-gray-500">End Date</p>
            <p className="text-lg font-semibold text-gray-800">{new Date(leave.endDate).toLocaleDateString()}</p>
          </div>

          <div>
            {leave.status === "Pending" ? (
  <div className="flex space-x-4 mt-2">
    <button
      className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
      onClick={()=>changeStatus(leave._id,"Approved")}
    >
      Approve
    </button>
    <button
      className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
      onClick={()=>changeStatus(leave._id,"Rejected")}
    >
      Reject
    </button>
  </div>
) : (
  <p className="text-lg font-semibold text-gray-800">{leave.status}</p>
)}

            
          </div>
        </div>
      </div>
    </div>
    ):<div>Loading...</div>}</>
  )
}

export default Detail;     

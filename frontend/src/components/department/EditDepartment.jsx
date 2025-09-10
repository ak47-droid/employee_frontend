import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'

const EditDepartment = () => {
  const {id} = useParams()
  const [department,setDepartment] = useState([])
  const [depLoading,setDepLoading] = useState(false)
  const navigate = useNavigate()


 useEffect(() => {
    const fetchDepartments = async () => {
      setDepLoading(true)
      try {
        const response = await axios.get(
          `http://localhost:5000/api/department/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
         setDepartment(response.data.department)
        }
      } catch (error) {
        if(error.response && !error.response.data.success) {
          alert(error.response.data.error)
        }
      }
      finally{
        setDepLoading(false)
      }
    };
    fetchDepartments();
  }, []);


    const handleChange = (e) => {
    const { name, value } = e.target;
    setDepartment({ ...department, [name]: value });
  };

  const handleSubmit = async(e)=>{
       e.preventDefault();
    try {
      const response = await axios.put(
        `http://localhost:5000/api/department/${id}`,
        department,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        navigate("/admin-dashboard/departments");
      }
    } catch (error) {
      if (error.response) {
        alert(
          error.response.data?.error ||
            "An error occurred while adding the department."
        );
      } else {
        alert("Network or server error.");
      }
      console.error("Add department error:", error);
    }
  }

  return (
    <>{depLoading ? <div>Loading...</div> :
    <div className="flex justify-center items-center min-h-screen bg-orange-50">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-orange-200">
        <h3 className="text-2xl font-semibold text-orange-600 mb-6 text-center">
          Edit Department
        </h3>
        <form className="space-y-5" onSubmit={handleSubmit} >
          <div>
            <label
              htmlFor="dep_name"
              className="block text-sm font-medium text-orange-700"
            >
              Department Name
            </label>
            <input
              type="text"
              id="dep_name"
              name="dep_name"
              value={department.dep_name}
              onChange={handleChange}
              placeholder="Enter Department Name"
              className="mt-1 w-full px-4 py-2 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
          <div>
            <label
              htmlFor="description"
              className="block text-sm font-medium text-orange-700"
            >
              Description
            </label>
            <textarea
              id="description"
              name="description"
              onChange={handleChange}
              value={department.description}
              placeholder="Description"
              rows="4"
              className="mt-1 w-full px-4 py-2 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 transition-colors"
          >
            Edit Department
          </button>
        </form>
      </div>
    </div>}
    </>
  )
}

export default EditDepartment
import React, { useEffect, useState } from 'react';
import { fetchDepartments } from '../../utils/EmployeeHelper';
import axios from 'axios';
import {useNavigate} from 'react-router-dom'

const Add = () => {

    const [departments,setDepartments] = useState([])
    const [formData,setFormData] = useState({})
    const navigate = useNavigate()

    useEffect(()=>{
        const getDepartments = async ()=>{
        const departments = await fetchDepartments()
        setDepartments(departments)
        }
        getDepartments();
    },[])

    const handleChange = (e) =>{
        const {name,value,files} = e.target;
        if(name === "image"){
            setFormData((prevData) => ({...prevData, [name] : files[0]}))
        }else{
            setFormData((prevData) => ({...prevData, [name] : value}))
        }
    }

    const handleSubmit =async(e)=>{
        e.preventDefault()

        const formDataObj = new FormData()
        Object.keys(formData).forEach((key)=>{
            formDataObj.append(key,formData[key])
        })

         try {
      const response = await axios.post(
        "http://localhost:5000/api/employee/add",
        formDataObj,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      if (response.data.success) {
        navigate("/admin-dashboard/employees");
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
    <div className="min-h-screen bg-white flex items-center justify-center py-10">
      <div className="w-full max-w-3xl bg-orange-50 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-orange-600 mb-6 text-center">Add New Employee</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              onChange={handleChange}
              placeholder="Insert Name"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              placeholder="Insert Email"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Employee ID */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Employee ID</label>
            <input
              type="text"
              name="employeeId"
              onChange={handleChange}
              placeholder="Employee ID"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* DOB */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Date of Birth</label>
            <input
              type="date"
              name="dob"
              onChange={handleChange}
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Gender */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Gender</label>
            <select
              name="gender"
              onChange={handleChange}
              required
              className="w-full border border-orange-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select Gender</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

          {/* Marital Status */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Marital Status</label>
            <select
              name="maritalStatus"
              onChange={handleChange}
              required
              className="w-full border border-orange-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select Status</option>
              <option value="single">Single</option>
              <option value="married">Married</option>
            </select>
          </div>

          {/* Designation */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Designation</label>
            <input
              type="text"
              name="designation"
              onChange={handleChange}
              placeholder="Designation"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Department */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Department</label>
            <select
              name="department"
              onChange={handleChange}
              required
              className="w-full border border-orange-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select Department</option>
              {departments.map(dep=>(
                <option key={dep._id} value={dep._id}>{dep.dep_name}</option>
              ))}
              {/* Add department options here */}
            </select>
          </div>

          {/* Salary */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Salary</label>
            <input
              type="number"
              name="salary"
              onChange={handleChange}
              placeholder="Salary"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Password</label>
            <input
              type="password"
              name="password"
              placeholder="******"
              onChange={handleChange}
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Role</label>
            <select
              name="role"
              onChange={handleChange}
              required
              className="w-full border border-orange-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="employee">Employee</option>
            </select>
          </div>

          {/* Image Upload */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Upload Image</label>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              accept="image/*"
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </form>

        {/* Submit Button */}
        <div className="mt-8 text-center">
          <button
          onClick={handleSubmit}
            type="submit"
            className="bg-orange-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-orange-600 transition duration-200"
          >
            Add Employee
          </button>
        </div>
      </div>
    </div>
  );
};

export default Add;

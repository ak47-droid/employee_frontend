import React, { useEffect, useState } from 'react';
import { fetchDepartments } from '../../utils/EmployeeHelper';
import axios from 'axios';
import {useNavigate, useParams} from 'react-router-dom'

const Edit = () => {

    const [employee,setEmployee] = useState({
        name:'',
        maritalStatus:'',
        designation:'',
        salary: 0,
        department: ''
    })
    const[departments,setDepartments] = useState(null)
    const navigate = useNavigate()
    const {id} = useParams()


        useEffect(()=>{
            const getDepartments = async ()=>{
            const departments = await fetchDepartments()
            setDepartments(departments)
            }
            getDepartments();
        },[])

    useEffect(()=>{
        const fetchEmployee = async ()=>{
      try {
        const response = await axios.get(
          `http://localhost:5000/api/employee/${id}`,
          {
            headers: {
              Authorization: `Bearer ${localStorage.getItem("token")}`,
            },
          }
        );
        if (response.data.success) {
            const employee = response.data.employee
          setEmployee((prev)=>({...prev, name: employee.userId.name,
            maritalStatus : employee.maritalStatus,
            designation: employee.designation,
        salary: employee.salary,
    department: employee.department}))
        }
      } catch (error) {
        if (error.response && !error.response.data.success) {
          alert(error.response.data.error)
        }
      }
    };
    fetchEmployee();
    },[])

    const handleChange = (e) =>{
        const {name,value} = e.target;
        setEmployee((prevData) => ({...prevData, [name] : value}))
        
    }

    const handleSubmit =async(e)=>{
        e.preventDefault();

         try {
      const response = await axios.put(
        `http://localhost:5000/api/employee/${id}`,
        employee,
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
    <>{departments && employee ? (
    <div className="min-h-screen bg-white flex items-center justify-center py-10">
      <div className="w-full max-w-3xl bg-orange-50 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-orange-600 mb-6 text-center">Edit Employee</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
          {/* Name */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Name</label>
            <input
              type="text"
              name="name"
              value={employee.name}
              onChange={handleChange}
              placeholder="Insert Name"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Marital Status */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Marital Status</label>
            <select
              name="maritalStatus"
              onChange={handleChange}
              value={employee.maritalStatus}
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
              value={employee.designation}
              placeholder="Designation"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>


          {/* Salary */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Salary</label>
            <input
              type="number"
              name="salary"
              onChange={handleChange}
              value={employee.salary}
              placeholder="Salary"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

            {/* Department */}
          <div className='col-span-2'>
            <label className="block text-orange-700 font-semibold mb-1">Department</label>
            <select
              name="department"
              onChange={handleChange}
              value={employee.department}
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


        </form>

        {/* Submit Button */}
        <div className="mt-8 text-center">
          <button
          onClick={handleSubmit}
            type="submit"
            className="bg-orange-500 text-white font-semibold px-6 py-2 rounded-lg hover:bg-orange-600 transition duration-200"
          >
            Edit Employee
          </button>
        </div>
      </div>
    </div>
    ) : <div>Loading...</div>}</>
  );
};

export default Edit;

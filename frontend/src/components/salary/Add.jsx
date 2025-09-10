import React, { useEffect, useState } from 'react';
import { fetchDepartments, getEmployees } from '../../utils/EmployeeHelper';
import axios from 'axios';
import {useNavigate, useParams} from 'react-router-dom'

const Add = () => {

    const [salary,setSalary] = useState({
        employeeId:null,
        basicSalary:0,
        allowances:0,
        deductions: 0,
        payDate: null
    })
    const[departments,setDepartments] = useState(null)
    const[employees,setEmployees] = useState([]);
    const navigate = useNavigate()
    


        useEffect(()=>{
            const getDepartments = async ()=>{
            const departments = await fetchDepartments()
            setDepartments(departments)
            }
            getDepartments();
        },[])

        const handleDepartment = async(e)=>{
            const emps = await getEmployees(e.target.value)
            setEmployees(emps)
        }

    const handleChange = (e) =>{
        const {name,value} = e.target;
        setSalary((prevData) => ({...prevData, [name] : value}))
        
    }

    const handleSubmit =async(e)=>{
        e.preventDefault();

         try {
      const response = await axios.post(
        `http://localhost:5000/api/salary/add`,
        salary,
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
    <>{departments ? (
    <div className="min-h-screen bg-white flex items-center justify-center py-10">
      <div className="w-full max-w-3xl bg-orange-50 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold text-orange-600 mb-6 text-center">Add Salary</h2>
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6" onSubmit={handleSubmit}>
             {/* Department */}
          <div className='col-span-2'>
            <label className="block text-orange-700 font-semibold mb-1">Department</label>
            <select
              name="department"
              onChange={handleDepartment}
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

          {/* Employee */}
          <div className='col-span-2'>
            <label className="block text-orange-700 font-semibold mb-1">Employee</label>
            <select
              name="employeeId"
              onChange={handleChange}
              required
              className="w-full border border-orange-300 rounded-lg p-2 bg-white focus:outline-none focus:ring-2 focus:ring-orange-500"
            >
              <option value="">Select Employee</option>
              {employees.map(emp=>(
                <option key={emp._id} value={emp._id}>{emp.employeeId}</option>
              ))}
              {/* Add department options here */}
            </select>
          </div>


          {/* Designation */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Basic Salary</label>
            <input
              type="number"
              name="basicSalary"
              onChange={handleChange}
              placeholder="basic salary"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

              {/* Allowances */}
           <div>
            <label className="block text-orange-700 font-semibold mb-1">Allowances</label>
            <input
              type="number"
              name="allowances"
              onChange={handleChange}
              placeholder="allowances"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>

          {/* Designation */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Deductions</label>
            <input
              type="number"
              name="deductions"
              onChange={handleChange}
              placeholder="deductions"
              required
              className="w-full border border-orange-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
         
          {/* Salary */}
          <div>
            <label className="block text-orange-700 font-semibold mb-1">Pay Date</label>
            <input
              type="date"
              name="payDate"
              onChange={handleChange}
              required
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
            Add Salary
          </button>
        </div>
      </div>
    </div>
    ) : <div>Loading...</div>}</>
  );
};

export default Add;

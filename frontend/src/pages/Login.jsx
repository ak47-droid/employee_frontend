import React, { useState } from 'react';
import axios from 'axios';
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';

const Login = () => {
const [email, setEmail] = useState('')
const [password, setPassword] = useState('')
const [error,setError] = useState(null)
const {login} = useAuth()
const navigate = useNavigate()

const handleSubmit = async(e)=>{
  setError(null)
  e.preventDefault()
  try{
    const response= await axios.post("http://localhost:5000/api/auth/login", {email,password});
    if(response.data.success){
      login(response.data.user)
      localStorage.setItem("token", response.data.token)
      if(response.data.user.role === "admin"){
        navigate('/admin-dashboard')
      }else {
        navigate('/employee-dashboard')
      }
    }
    console.log(response);
    
    

  }catch(err){  
    console.log(err);
    
    if(err.response && !err.response.data.success){
      setError(err.response.data.error)
    } else {
      setError("Server error")
    }
    
  }

};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h1 className="text-2xl font-bold text-center text-blue-600 mb-6">
          Employee Management System
        </h1>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold text-gray-700">Login</h2>
          {error && <p className='text-red-500'>{error}</p>}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="text"
              id="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e)=> setEmail(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-700">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="********"
              onChange={(e)=> setPassword(e.target.value)}
              required
              className="mt-1 w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-300"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;

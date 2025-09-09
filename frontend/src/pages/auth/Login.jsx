import axios from "axios";
import React, { useState } from "react";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../config";

export default function Login() {
  const navigate = useNavigate()
  const [loginFormData,setLoginFormData]=useState({
    email:"",
    password:""
  })


  const handleChange = (e)=>{
    setLoginFormData({...loginFormData,[e.target.name]:e.target.value})
  }
   const handleSubmit = async(e)=>{
    e.preventDefault()    
  try {
      await axios.post(`${BASE_URL}/auth/user/login`,loginFormData,{withCredentials:true})
      .then(res=>{
         localStorage.setItem("userToken",JSON.stringify(res.data.token))
     setLoginFormData({email:"",password:""})
     toast.success(res.data.message)
     setTimeout(()=>navigate("/"),2000)
    
    })
    
  } catch (err) {
     toast.error(err.response?.data || err.message)
  }
   }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
        <aside className="hidden md:flex md:w-1/3 bg-gradient-to-b from-red-500 to-red-300 text-white p-8 flex-col justify-center">
          <h2 className="text-3xl font-bold">Zomato</h2>
          <p className="mt-3 text-sm opacity-95">Welcome back — find your favourite meals nearby.</p>
        </aside>

        <div className="w-full md:w-2/3 p-8">
          <h3 className="text-xl font-semibold mb-4">Sign in to your account</h3>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                aria-label="Email"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="you@example.com"
                value={loginFormData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                name="password"
                aria-label="Password"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="Your password"
                   value={loginFormData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <button  type="submit" className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg">
                Login
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Don't have an account? <Link to="/user/register"  className="text-red-500 underline">Create an account</Link>.
            </p>
          </form>
        </div>
      </div>
    </div>

  )
}
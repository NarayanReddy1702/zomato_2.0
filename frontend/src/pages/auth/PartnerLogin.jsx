import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { BASE_URL } from '../../config'
import toast from 'react-hot-toast'
import axios from 'axios'

const PartnerLogin = () => {
  const navigate = useNavigate()
    const [loginFormData,setLoginFormData]=useState({
    email:"",
    password:""
  })


  const handleChange = (e)=>{
    setLoginFormData({...loginFormData,[e.target.name]:e.target.value})
  }
  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    const res = await axios.post(
      `${BASE_URL}/auth/foodPartner/food-partner-login`,
      loginFormData,
      { withCredentials: true }
    );

    // reset form
    setLoginFormData({ email: "", password: "" });

    // save token
    if (res.data?.foodPartnerToken) {
      localStorage.setItem("foodPartnerToken", res.data.foodPartnerToken);
    }

    // success toast
    toast.success(res.data?.message || "Login successful");

    // redirect
    navigate("/food-partner/create-fooditem");

  } catch (err) {
    toast.error(err.response?.data?.message || err.message || "Login failed");
  }
};

  return (
       <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        <aside className="hidden md:flex md:w-1/3 bg-gradient-to-b from-red-600 to-red-400 text-white p-8 flex-col justify-center">
          <h1 className="text-3xl font-extrabold tracking-tight">Zomato</h1>
          <p className="mt-3 text-sm opacity-95">Welcome back — find your favourite meals nearby.</p>
        </aside>

        <main className="w-full md:w-2/3 p-8">
          <h2 className="text-2xl font-semibold mb-6">Login Partner</h2>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                value={loginFormData.email}
                onChange={handleChange}
                aria-label="Email"
                placeholder="you@example.com"
                className="mt-2 w-full px-4 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                aria-label="Password"
                 value={loginFormData.password}
                onChange={handleChange}
                placeholder="Your password"
                className="mt-2 w-full px-4 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg transition-colors"
              >
                login as Patner
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Don't have an account? <Link to="/food-partner/register" className="text-red-500 underline">Create New Partner</Link>.
            </p>
          </form>
        </main>
      </div>
    </div>
  )
}

export default PartnerLogin

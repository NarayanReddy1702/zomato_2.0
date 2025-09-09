import React, { useState } from "react";
import { Link, redirect, useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../../config";
import toast from "react-hot-toast";

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      axios
        .post(`${BASE_URL}/auth/user/register`, formData, {
          withCredentials: true,
        })
        .then((res) => {
          console.log(res.data);
          setFormData({
            fullName: "",
            email: "",
            password: "",
          });
          localStorage.setItem("userToken", res.data.token);
          toast.success(res.data.message);
          setTimeout(() => {
            navigate("/user/login");
          }, 2000);
        })
        .catch((err) => {
          toast.error(err.response?.data || err.message);
        });
    } catch (error) {}
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col md:flex-row">
        <aside className="hidden md:flex md:w-1/3 bg-gradient-to-b from-red-500 to-red-300 text-white p-8 flex-col justify-center">
          <h2 className="text-3xl font-bold">Zomato</h2>
          <p className="mt-3 text-sm opacity-95">
            Create your account to discover great food nearby.
          </p>
        </aside>

        <div className="w-full md:w-2/3 p-8">
          <div className="gap-x-4 flex items-center mb-5">
            {" "}
            <h3 className="text-xl font-semibold ">Register</h3>
            <h1>Switch</h1>{" "}
            <span
              className="text-red-500 text-semibold text-base cursor-pointer"
              onClick={() => navigate("/user/register")}
            >
              Normal
            </span>
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <span
              onClick={() => navigate("/food-partner/register")}
              className="text-red-500 cursor-pointer text-semibold text-base"
            >
              Partner
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                name="fullName"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="Jane Doe"
                value={formData.fullName}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Email
              </label>
              <input
                type="email"
                name="email"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                name="password"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="At least 8 characters"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg"
              >
                Create an account
              </button>
            </div>

            <p className="text-xs text-gray-500">
              If you have already an account{" "}
              <Link to="/user/login" className="text-red-500 underline">
                login
              </Link>
              .
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

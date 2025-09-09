import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../config";
import toast from "react-hot-toast";
import axios from "axios";

export default function PartnerRegister() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contactName: "",
    phone: "",
    address: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios
        .post(`${BASE_URL}/auth/foodPartner/food-partner-register`, formData, {
          withCredentials: true,
        })
        .then((res) => {
          console.log(res.data);
          setFormData({
            name: "",
            email: "",
            password: "",
            contactName: "",
            phone: "",
            address: "",
          });
          localStorage.setItem("foodPartnerToken",res.data?.foodPartnerToken)
          toast.success(res.data.message);
          
          setTimeout(() => {
            navigate("/food-partner/login");
          }, 2000);
        })
        .catch((err) => {
          toast.error(err.response?.data || err.message);
        });
    } catch (error) {}
  };
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
        <aside className="hidden lg:flex lg:w-1/3 bg-gradient-to-b from-red-500 to-red-300 text-white p-8 flex-col justify-center">
          <h2 className="text-3xl font-bold">Zomato Partner</h2>
          <p className="mt-3 text-sm opacity-95">
            Join as a partner to reach more customers.
          </p>
        </aside>

        <div className="w-full lg:w-2/3 p-8">
          <div className="gap-x-4 flex items-center mb-5">
            {" "}
            <h3 className="text-xl font-semibold ">Partner Registration</h3>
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

          <form  onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Name
              </label>
              <input
                name="name"
                aria-label="Partner name"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="Restaurant or Business name"
                value={formData.name}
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
                aria-label="Email"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="you@business.com"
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
                aria-label="Password"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="Choose a secure password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Address
              </label>
              <input
                name="address"
                aria-label="Address"
                className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                placeholder="123 Main St, City, State"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Phone
                </label>
                <input
                  name="phone"
                  aria-label="Phone"
                  className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                  placeholder="+1 555 555 5555"
                  value={formData.phone}
                onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700">
                  Contact name
                </label>
                <input
                  name="contactName"
                  aria-label="Contact name"
                  className="mt-2 w-full px-3 py-2 border border-gray-200 rounded-lg bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
                  placeholder="Primary contact (e.g., John Doe)"
                  value={formData.contactName}
                onChange={handleChange}
                />
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="w-full bg-red-500 hover:bg-red-600 text-white font-semibold py-2 rounded-lg"
              >
                Register as Partner
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Partner already has an account{" "}
              <Link to="/food-partner/login" className="text-red-500 underline">
                login as Partner
              </Link>
              .
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

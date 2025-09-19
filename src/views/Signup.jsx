import React from "react";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="flex flex-col justify-between h-full p-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Create your
          <br /> PopX account
        </h1>

        <div className="mt-6 space-y-6">
          {/* Full Name */}
          <div className="relative">
            <label
              htmlFor="fullName"
              className="absolute -top-2 left-3 text-xs font-semibold bg-white px-1 text-purple-600"
            >
              Full Name<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              placeholder="Marry Doe"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none  text-sm placeholder-gray-400"
            />
          </div>

          {/* Phone Number */}
          <div className="relative">
            <label
              htmlFor="phone"
              className="absolute -top-2 left-3 text-xs font-semibold bg-white px-1 text-purple-600"
            >
              Phone number<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="phone"
              placeholder="Marry Doe"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none  text-sm placeholder-gray-400"
            />
          </div>

          {/* Email */}
          <div className="relative">
            <label
              htmlFor="email"
              className="absolute -top-2 left-3 text-xs font-semibold bg-white px-1 text-purple-600"
            >
              Email address<span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              placeholder="Marry Doe"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none  text-sm placeholder-gray-400"
            />
          </div>

          {/* Password */}
          <div className="relative">
            <label
              htmlFor="password"
              className="absolute -top-2 left-3 text-xs font-semibold bg-white px-1 text-purple-600"
            >
              Password<span className="text-red-500">*</span>
            </label>
            <input
              type="password"
              id="password"
              placeholder="Marry Doe"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none  text-sm placeholder-gray-400"
            />
          </div>

          {/* Company Name */}
          <div className="relative">
            <label
              htmlFor="company"
              className="absolute -top-2 left-3 text-xs font-semibold bg-white px-1 text-purple-600"
            >
              Company name
            </label>
            <input
              type="text"
              id="company"
              placeholder="Marry Doe"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none  text-sm placeholder-gray-400"
            />
          </div>

          {/* Agency */}
          <div>
            <p className="text-sm font-semibold text-gray-700 mb-2">
              Are you an Agency?*
            </p>
            <div className="flex items-center space-x-6">
              <label className="flex items-center space-x-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  className="h-4 w-4 text-purple-600 border-gray-300 "
                  defaultChecked
                />
                <span>Yes</span>
              </label>
              <label className="flex items-center space-x-2 text-sm">
                <input
                  type="radio"
                  name="agency"
                  className="h-4 w-4 text-purple-600 border-gray-300 "
                />
                <span>No</span>
              </label>
            </div>
          </div>
        </div>
      </div>

      {/* Button */}
      <Link
        to="/account"
        className="w-full bg-[#6C25FF] text-white py-3 text-center rounded-md font-semibold mb-6 transition duration-300 hover:bg-[#6C25FF4B] hover:text-black"
      >
        Create Account
      </Link>
    </div>
  );
}

export default Signup;

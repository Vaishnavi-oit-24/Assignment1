import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="flex flex-col justify-between h-full p-6  mt-4">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Signin to your<br/>
           PopX account
        </h1>
     
        <p className="text-gray-500 mt-1 text-[16px] font-normal leading-relaxed tracking-wide">
          Lorem ipsum dolor sit amet,<br/>
           consectetur adipiscing elit,
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <div className="relative">
            <label
              htmlFor="email"
              className="absolute -top-2 left-3 text-xs font-semibold bg-white px-1 text-purple-600" 
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter email address"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none  text-sm "
            />
          </div>
          </div>
          <div className="relative">
             <label
              htmlFor="password"
              className="absolute -top-2 left-3 text-xs font-semibold bg-white px-1 text-purple-600"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter password"
              className="block w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none  text-sm "
            />
          </div>
         

         
          <Link
        to="/account"
        className="block w-full bg-[#6C25FF] text-white py-3 rounded-md text-center text-[14px] font-semibold rounded-md text-center text-[14px] font-semibold transition duration-300 hover:bg-gray-300"
      >
        Login
      </Link>
     
        </div>
         
        
      </div>
      
 
    </div>
  );
}

export default Login;

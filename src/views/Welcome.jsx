import React from "react";
import { Link } from "react-router-dom";

function Welcome() {
  const circles = [
    { num: 1, top: "25%", left: "50%" },
    { num: 2, top: "50%", left: "42%" },
    { num: 3, top: "67%", left: "47%" },
    { num: 4, top: "79%", left: "62%" },
    { num: 5, top: "90%", left: "76%" },
    { num: 6, top: "102%", left: "89%" },
  ];

  return (
    <div className="flex justify-center items-center w-[380px] h-[800px] bg-gray-100">
      {/* Card */}
      <div className="w-[380px] h-[800px] bg-white flex flex-col p-6">
        {/* Circles Illustration */}
        <div className="relative w-full h-[325px] flex justify-center items-center overflow-hidden">
          <div className="relative w-[290px] h-[280px]">
            {circles.map((circle) => (
              <div
                key={circle.num}
                className="absolute w-8 h-8 flex items-center justify-center rounded-full bg-yellow-400 text-white text-sm font-semibold hover:bg-blue-500 transition-colors duration-300"
                style={{
                  top: circle.top,
                  left: circle.left,
                  transform: "translate(-50%, -50%)",
                }}
              >
                {circle.num}
              </div>
            ))}
          </div>
        </div>

        {/* Text + Buttons Section */}
        <div className="flex flex-col justify-end flex-1">
          {/* Text Section */}
          <div className="text-left mb-6">
            <h1 className="text-[22px] font-bold text-gray-800 leading-snug">
              Welcome to PopX
            </h1>
            <p className="text-gray-500 mt-1 text-[15px] font-normal leading-relaxed tracking-wide">
              Lorem ipsum dolor sit amet,
              <br />
              consectetur adipiscing elit,
            </p>
          </div>

          {/* Buttons Section */}
          <div className="w-full space-y-3 mb-2">
            <Link
              to="/signup"
              className="block w-full bg-[#6C25FF] text-white py-3 rounded-md text-center text-[14px] font-semibold transition duration-300  hover:bg-[#6C25FF4B] hover:text-white"
            >
              Create Account
            </Link>
            <Link
              to="/login"
              className="block w-full bg-[#6C25FF] text-white  py-3 rounded-md text-center text-[14px] font-semibold transition duration-300 hover:bg-[#6C25FF4B] hover:text-white "
            >
              Already Registered? Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Welcome;

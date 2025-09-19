import React from "react";
import { Camera } from "lucide-react";

function Account() {
  return (
    <div className="bg-gray-100 min-h-screen flex flex-col">
      {/* Header */}
      <h1 className="text-xl font-bold p-4 bg-white  border-b">
        Account Settings
      </h1>

      {/* Main White Section */}
      <div className=" p-6 border-t  flex-1 flex flex-col ">
        {/* Profile Section */}
        <div className="flex items-center space-x-4">
          <div className="relative w-20 h-20">
            <img
              src="https://th.bing.com/th/id/OIP.S-K2MHJ15XDPVA-AIJ7D4gAAAA?w=100&h=100&c=7&r=0&o=5&dpr=1.3&pid=1.7"
              alt="profile"
              className="w-20 h-20 rounded-full object-cover"
            />
            {/* Camera Icon Overlay */}
            <label className="absolute bottom-1 right-1 bg-[#6C25FF] text-white p-1 rounded-full cursor-pointer">
              <input type="file" className="hidden" />
              <Camera size={16} />
            </label>
          </div>
          <div>
            <h2 className="font-semibold">Marry Doe</h2>
            <p className="text-sm text-gray-500">Marry@gmail.com</p>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-gray-800 text-[15px] mt-4">
          Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam
          Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquyam Erat,
          Sed Diam
        </p>
        <div className=" p-6 border-t border-dashed border-gray-400 mt-6"></div>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />

        <br />

        <div className=" p-6 border-t border-dashed border-gray-400 mt-6"></div>
      </div>
    </div>
  );
}

export default Account;

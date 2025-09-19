import React from "react";

function DeviceFrame({ children }) {
  return (
    <div className="w-[380px] h-[800px] bg-white   border border-gray-300 bg-base    overflow-hidden py-0">
      {children}
    </div>
  );
}

export default DeviceFrame;

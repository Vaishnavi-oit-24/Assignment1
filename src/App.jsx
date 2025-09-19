import React from 'react'
import { Routes, Route } from 'react-router-dom'

import DeviceFrame from './components/DeviceFrame'
import Welcome from './views/Welcome'
import Login from './views/Login'
import Signup from './views/Signup'
import Account from './views/Account'

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <DeviceFrame>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup/>} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </DeviceFrame>
    </div>
  )
}

export default App

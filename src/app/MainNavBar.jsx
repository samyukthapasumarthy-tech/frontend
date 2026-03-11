import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Home'
import AdminLogin from './AdminLogin'
import Registration from './Registration'

export default function MainNavBar() {
  return (
    <div>
        <Link to="/" >Home</Link>
        <Link to="/registration" >Registration</Link>
        <Link to="/admin-login" >Admin Login</Link>
        
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/admin-login" element={<AdminLogin />} />
            <Route path="/registration" element={<Registration />} />
        </Routes>
    </div>
  )
}

import React from 'react'
import { Link, Route, Routes, useNavigate } from 'react-router-dom'
import Home from './Home'
import Applications from './Applications'
import Api from './Api'
import Logout from './Logout'

export default function NavBar() {
  const navigate = useNavigate();

  const handleLogout = () => {
    sessionStorage.removeItem('isAdmin');
    navigate('/');
    window.location.reload();
  };


  return (
    <div>
      <h1>Admin Dashboard</h1>


           <Link to="/">Home</Link>
           <Link to="applications">Applications</Link>
           <Link to="api">Api</Link>
           <Link to="logout">Logout</Link>
           <button onClick={handleLogout} >Logout</button>


        <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="applications" element={<Applications/>} />
            <Route path="/api" element={<Api/>} />
            <Route path="logout" element={<Logout/>} />
        </Routes>
    </div>
  )
}

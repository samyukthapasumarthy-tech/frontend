//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'

import { HashRouter } from "react-router-dom"
import NavBar from "./admin/NavBar"
import MainNavBar from "./app/MainNavBar"
import { useEffect, useState } from "react"

function App() {
   const [isAdmin,setIsAdmin] = useState(false)

   useEffect(() => {
    const adminstatus = sessionStorage.getItem('isAdmin') === 'true';
    setIsAdmin(adminstatus);
   }, []);
  

  return (
    <div>
      <h3 style={{textAlign: 'center', color: 'blue'}}>Demo App with API</h3>

      <HashRouter>
      {isAdmin && <NavBar/>}
      {!isAdmin && <MainNavBar/>}
      </HashRouter>
    </div>
  )
}

export default App

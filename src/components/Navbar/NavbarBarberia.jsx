import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import './navbar.css';

export const NavbarBarberia = () => {
  const navigate = useNavigate()

  return (
    <nav className='nav-ppal'>
      <div className='navbar-container'>
        <Link to="/" className='navbar-img'> Logo barberia</Link>
        <div className='navbar-links'>
        
          <Link to="/schedule">Schedule</Link>
          <Link to="/service">Services</Link>
        </div>
        <button
          className='navbar-btn' 
          onClick={()=>navigate('./login')}>Login barber</button>
        </div> 

    </nav>
  )
}

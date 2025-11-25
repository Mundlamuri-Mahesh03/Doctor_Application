import React, { useState } from 'react'
import {NavLink} from 'react-router-dom';

const NavMenu = () => {
  const [user,setUser] = useState(false);
  return (
    <>
<nav className="navbar navbar-expand-lg">
  <div className="container-fluid">
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarTogglerDemo01" aria-controls="navbarTogglerDemo01" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon" />
    </button>
    <div className="collapse navbar-collapse" id="navbarTogglerDemo01">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <NavLink className="nav-link"  to='/'>Home</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to='/about'>About</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to='/doctors'>Doctors</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to='/gallery'>Gallery</NavLink>
        </li>
        <li className="nav-item">
          <NavLink className="nav-link" to='/contact'>Contact</NavLink>
        </li>
      </ul>
      <form className="d-flex" role="search">
        
        <button className="btn btn-outline-success" type="submit">Book Appointment</button>
      </form>
        <ul>

          {user?<li className='nav-item'> <NavLink className='nav-item' to='/user/profile'>
          My Account
          </NavLink> </li>: <li>
            <NavLink className='nav-item' to='/user/profile'>
         Login
          </NavLink>
            </li>}
        </ul>
        
    </div>
  </div>
</nav>


    </>
  )
}

export default NavMenu
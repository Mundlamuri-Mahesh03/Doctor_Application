import React from "react";
import Topbar from "./Topbar";
import NavMenu from "./NavMenu";
import Logo from '../../../assets/groot.jpg'
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <>
      <div className="navbar-container sticky-top">
        <div className="row">
          <div className="col-md-2">
            <NavLink to='/'>
<img src={Logo} alt='logo' className="brand-logo"/>
            </NavLink>
          </div>
          <div className="col-md-10">
            <div>
              <Topbar />
            </div>
            <div>
              <NavMenu />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;

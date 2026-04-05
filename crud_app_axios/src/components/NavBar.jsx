import React from "react";
import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <>
      <nav className="navbar navbar-dark bg-dark">
        <div className="container">
          <Link to="/" className="navbar-brand">
            CRUD App
          </Link>
          <Link to="/add" className="btn btn-success">
            Add User
          </Link>
        </div>
      </nav>
    </>
  );
};

export default NavBar;

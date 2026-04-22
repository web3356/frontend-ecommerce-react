import React from 'react'
// import { Link } from 'react-router-dom'
import "../App.css"
import logo from "../assets/MywebLogo.png"

function NaveBar() {
  return (
    <>
      <div className="NaveBar">
        <div className="data">

          {/* Logo */}
          <div className="logo">
            <img src={logo} alt="logo" className="logo-img"  />
          </div>

          {/* Search */}
          <div className="search">
            <input 
              type="text" 
              placeholder="Search..." 
              className="form-control"
            />
            <button className="btn btn-danger ms-2">Search</button>
          </div>

          {/* Menu */}
          <div className="menu">
            <ul>
              <li>Home</li>
              <li>About</li>
              <li>Gallery</li>
              <li>Gallery</li>
              
            </ul>
          </div>

        </div>
      </div>
    </>
  )
}

export default NaveBar
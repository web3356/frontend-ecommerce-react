import React from 'react'
import { Link } from "react-router-dom"

import dress from "../assets/MywebLogo.png"
import fashion from "../assets/MywebLogo.png"
import beauty from "../assets/MywebLogo.png"
import shoes from "../assets/MywebLogo.png"
import home from "../assets/MywebLogo.png"
import grocery from "../assets/MywebLogo.png"
import sports from "../assets/MywebLogo.png"
import electronic from "../assets/MywebLogo.png"

let data = [
  {
    title: "Dress",
    img: dress,
    description: "Explore latest dresses",
    explore: "Explore More",
    path: "/dress"
  },
  {
    title: "Fashion",
    img: fashion,
    description: "Trending fashion styles",
    explore: "Explore More",
    path: "/fashion"
  },
  {
    title: "Beauty",
    img: beauty,
    description: "Beauty products collection",
    explore: "Explore More",
    path: "/beauty"
  },
  {
    title: "Shoes",
    img: shoes,
    description: "Comfortable shoes",
    explore: "Explore More",
    path: "/shoes"
  },
  {
    title: "Home",
    img: home,
    description: "Home essentials",
    explore: "Explore More",
    path: "/home"
  },
  {
    title: "Grocery",
    img: grocery,
    description: "Daily grocery items",
    explore: "Explore More",
    path: "/grocery"
  },
  {
    title: "Sports",
    img: sports,
    description: "Sports gear",
    explore: "Explore More",
    path: "/sports"
  },
  {
    title: "Electronic",
    img: electronic,
    description: "Electronic devices",
    explore: "Explore More",
    path: "/electronic"
  },
]

function Landing() {
  return (
    <div className="container-fluid">
      <div className="row justify-content-center align-items-center g-3">

        {data.map((item, index) => (
          <div className="col-md-3" key={index}>

            <div 
              className="card"
              style={{
                borderRadius: "10px",
                overflow: "hidden",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
              }}
            >

              <img 
                className="card-img-top" 
                src={item.img} 
                alt={item.title}
                style={{height:"180px", objectFit:"cover"}}
              />

              <div 
                className="card-body"
                style={{textAlign:"center"}}
              >
                <h4>{item.title}</h4>
                <p style={{fontSize:"14px"}}>{item.description}</p>

                <Link 
                  to={item.path}
                  style={{
                    textDecoration:"none",
                    background:"#dc3545",
                    color:"white",
                    padding:"8px 12px",
                    borderRadius:"5px"
                  }}
                >
                  {item.explore}
                </Link>

              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default Landing
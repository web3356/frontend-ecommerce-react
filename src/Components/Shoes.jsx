import React from 'react'
import img from "../assets/MywebLogo.png"

const products = [
  {
    title: "Running Shoes",
    price: "$70",
    category: "Sports",
    description: "Lightweight running shoes for daily workouts.",
    image: img
  },
  {
    title: "Casual Sneakers",
    price: "$50",
    category: "Casual",
    description: "Comfortable sneakers for everyday use.",
    image: img
  },
  {
    title: "Formal Shoes",
    price: "$90",
    category: "Formal",
    description: "Elegant leather shoes for office wear.",
    image: img
  },
  {
    title: "Sandals",
    price: "$30",
    category: "Summer",
    description: "Breathable sandals for hot weather.",
    image: img
  }
]

function Shoes() {
  return (
    <div style={{padding:"20px"}}>

      <h1 style={{textAlign:"center", marginBottom:"20px"}}>
        Shoes Collection
      </h1>

      <div
        style={{
          display:"flex",
          flexWrap:"wrap",
          justifyContent:"center",
          gap:"20px"
        }}
      >

        {products.map((item, index) => (

          <div
            key={index}
            style={{
              width:"250px",
              borderRadius:"10px",
              overflow:"hidden",
              boxShadow:"0 5px 15px rgba(0,0,0,0.2)",
              background:"#fff"
            }}
          >

            <img
              src={item.image}
              alt={item.title}
              style={{
                width:"100%",
                height:"180px",
                objectFit:"cover"
              }}
            />

            <div style={{padding:"15px"}}>

              <h4>{item.title}</h4>

              <p style={{fontSize:"14px", color:"#555"}}>
                {item.description}
              </p>

              <p><strong>Category:</strong> {item.category}</p>

              <p style={{fontWeight:"bold", color:"#007bff"}}>
                {item.price}
              </p>

              <button
                style={{
                  width:"100%",
                  padding:"10px",
                  background:"#007bff",
                  color:"#fff",
                  border:"none",
                  borderRadius:"5px",
                  cursor:"pointer"
                }}
              >
                Buy Now
              </button>

            </div>

          </div>

        ))}

      </div>
    </div>
  )
}

export default Shoes
import React from 'react'
import img from "../assets/MywebLogo.png"

const products = [
  {
    title: "Sofa Set",
    price: "$300",
    category: "Furniture",
    description: "Comfortable modern sofa set for living room.",
    image: img
  },
  {
    title: "Dining Table",
    price: "$250",
    category: "Furniture",
    description: "Wooden dining table for family meals.",
    image: img
  },
  {
    title: "Wall Clock",
    price: "$40",
    category: "Decor",
    description: "Stylish wall clock for home decoration.",
    image: img
  },
  {
    title: "Bed Lamp",
    price: "$35",
    category: "Lighting",
    description: "Soft light lamp for bedroom ambiance.",
    image: img
  }
]

function Home() {
  return (
    <div style={{padding:"20px"}}>

      <h1 style={{textAlign:"center", marginBottom:"20px"}}>
        Home Collection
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

              <p style={{fontWeight:"bold", color:"#28a745"}}>
                {item.price}
              </p>

              <button
                style={{
                  width:"100%",
                  padding:"10px",
                  background:"#28a745",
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

export default Home
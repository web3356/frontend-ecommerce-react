import React from 'react'
import img from "../assets/MywebLogo.png"

const products = [
  {
    title: "Smartphone",
    price: "$500",
    category: "Mobile",
    description: "Latest smartphone with high performance.",
    image: img
  },
  {
    title: "Laptop",
    price: "$900",
    category: "Computers",
    description: "Powerful laptop for work and gaming.",
    image: img
  },
  {
    title: "Headphones",
    price: "$80",
    category: "Audio",
    description: "Noise-cancelling wireless headphones.",
    image: img
  },
  {
    title: "Smart Watch",
    price: "$120",
    category: "Wearable",
    description: "Track fitness and notifications easily.",
    image: img
  }
]

function Electronic() {
  return (
    <div style={{padding:"20px"}}>

      <h1 style={{textAlign:"center", marginBottom:"20px"}}>
        Electronics Collection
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

              <p style={{fontWeight:"bold", color:"#673ab7"}}>
                {item.price}
              </p>

              <button
                style={{
                  width:"100%",
                  padding:"10px",
                  background:"#673ab7",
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

export default Electronic
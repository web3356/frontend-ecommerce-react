import React from 'react'
import img from "../assets/MywebLogo.png"

const products = [
  {
    title: "Face Cream",
    price: "$25",
    category: "Skincare",
    description: "Hydrating face cream for glowing skin.",
    image: img
  },
  {
    title: "Lipstick",
    price: "$15",
    category: "Makeup",
    description: "Long-lasting matte lipstick.",
    image: img
  },
  {
    title: "Perfume",
    price: "$40",
    category: "Fragrance",
    description: "Fresh and long-lasting perfume.",
    image: img
  },
  {
    title: "Face Wash",
    price: "$18",
    category: "Skincare",
    description: "Gentle face wash for all skin types.",
    image: img
  }
]

function Beauty() {
  return (
    <div style={{padding:"20px"}}>

      <h1 style={{textAlign:"center", marginBottom:"20px"}}>
        Beauty Collection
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

              <p style={{fontWeight:"bold", color:"#e91e63"}}>
                {item.price}
              </p>

              <button
                style={{
                  width:"100%",
                  padding:"10px",
                  background:"#e91e63",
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

export default Beauty
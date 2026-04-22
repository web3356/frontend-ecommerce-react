import React from 'react'
import img from "../assets/MywebLogo.png"

const products = [
  {
    title: "Stylish Jacket",
    price: "$80",
    category: "Winter Wear",
    description: "Warm and trendy jacket for winter season.",
    image: img
  },
  {
    title: "Denim Jeans",
    price: "$45",
    category: "Casual",
    description: "Comfortable slim-fit denim jeans.",
    image: img
  },
  {
    title: "T-Shirt",
    price: "$20",
    category: "Summer",
    description: "Cool cotton t-shirt for daily wear.",
    image: img
  },
  {
    title: "Hoodie",
    price: "$55",
    category: "Street Style",
    description: "Modern hoodie with premium fabric.",
    image: img
  }
]

function Fashion() {
  return (
    <div style={{padding:"20px"}}>

      <h1 style={{textAlign:"center", marginBottom:"20px"}}>
        Fashion Collection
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

              <p style={{fontWeight:"bold", color:"#dc3545"}}>
                {item.price}
              </p>

              <button
                style={{
                  width:"100%",
                  padding:"10px",
                  background:"#000",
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

export default Fashion
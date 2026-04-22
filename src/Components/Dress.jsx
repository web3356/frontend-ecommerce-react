import React from 'react'
import img from "../assets/MywebLogo.png"

const products = [
  {
    title: "Red Party Dress",
    price: "$49",
    category: "Women",
    description: "Stylish red dress for parties and events.",
    image: img
  },
  {
    title: "Casual Summer Dress",
    price: "$35",
    category: "Casual",
    description: "Lightweight summer dress for daily wear.",
    image: img
  },
  {
    title: "Formal Black Dress",
    price: "$60",
    category: "Formal",
    description: "Elegant black dress for formal occasions.",
    image: img
  },
  {
    title: "Floral Dress",
    price: "$40",
    category: "Fashion",
    description: "Trendy floral printed dress.",
    image: img
  }
]

function Dress() {
  return (
    <div 
      className="container-fluid"
      style={{padding:"20px"}}
    >

      <h1 style={{textAlign:"center", marginBottom:"20px"}}>
        Dress Collection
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

              <p 
                style={{
                  fontWeight:"bold",
                  color:"#dc3545"
                }}
              >
                {item.price}
              </p>

              <button
                style={{
                  width:"100%",
                  padding:"10px",
                  background:"#dc3545",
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

export default Dress
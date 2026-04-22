import React from 'react'
import img from "../assets/MywebLogo.png"

const products = [
  {
    title: "Football",
    price: "$25",
    category: "Outdoor",
    description: "High-quality football for matches.",
    image: img
  },
  {
    title: "Cricket Bat",
    price: "$60",
    category: "Cricket",
    description: "Durable bat for professional play.",
    image: img
  },
  {
    title: "Dumbbells",
    price: "$40",
    category: "Fitness",
    description: "Perfect for home workouts.",
    image: img
  },
  {
    title: "Tennis Racket",
    price: "$50",
    category: "Tennis",
    description: "Lightweight racket with strong grip.",
    image: img
  }
]

function Sports() {
  return (
    <div style={{padding:"20px"}}>

      <h1 style={{textAlign:"center", marginBottom:"20px"}}>
        Sports Collection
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

              <p style={{fontWeight:"bold", color:"#ff5722"}}>
                {item.price}
              </p>

              <button
                style={{
                  width:"100%",
                  padding:"10px",
                  background:"#ff5722",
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

export default Sports
import React from 'react'
import img from "../assets/MywebLogo.png"
import {Link} from "react-router-dom"
function Signup() {
  return (
   <>
 <div 
 className="Signup" 
 style={{
   display:"flex",
   justifyContent:"center",
   alignItems:"center",
   height:"100vh",
   backgroundImage: `url(${img})`,
   backgroundSize:"cover",
   backgroundPosition:"center",
   backgroundRepeat:"no-repeat"
 }}
>

   <form 
   action="" 
   className='mt-5' 
   style={{
     display:"flex",
     justifyContent:"center",
     flexDirection:"column",
     flexWrap:"wrap",
     padding:"20px",
     margin:"12px",
     gap:"12px",
     border:"1px solid #ccc",
     width:"320px",
     borderRadius:"10px",
     background:"rgba(255,255,255,0.85)",
     boxShadow:"0 5px 15px rgba(0,0,0,0.2)"
   }}
>

<label>Full Name</label>
<input 
type="text" 
placeholder="Enter Full Name"
style={{
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>
    
<label>Username</label>  
<input 
type="text" 
placeholder="Enter Username"
style={{
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>
    

<label>Email</label>  
<input 
type="email" 
placeholder="Enter Email"
style={{
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>


<label>Password</label>  
<input 
type="password" 
placeholder="Enter Password"
style={{
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>
    

<label>Confirm Password</label>  
<input 
type="password" 
placeholder="Enter Confirm Password"
style={{
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>

<div 
className="btn" 
style={{
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  flexDirection:"column",
  marginTop:"10px"
}}
>
<button 
className='btn btn-danger w-25'
style={{
  padding:"10px",
  borderRadius:"5px",
  width:"100%",
  cursor:"pointer"
}}
>
Signup
</button>

<span style={{marginTop:"10px", fontSize:"14px"}}>
Have an account? 
<Link to="/login">Sign In</Link>
</span>
</div>

    </form> 
    </div>  
   </>
  )
}

export default Signup
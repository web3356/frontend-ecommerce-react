import React from 'react'
import img from "../assets/MywebLogo.png" // optional background
import {Link } from "react-router-dom"
function Login() {
  return (
<>
<div 
className="Login" 
style={{
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  height:"100vh",
  backgroundImage:`url(${img})`,
  backgroundSize:"cover",
  backgroundPosition:"center",
  backgroundRepeat:"no-repeat"
}}
>

<form 
className='mt-5' 
style={{
  display:"flex",
  justifyContent:"center",
  alignItems:"center",
  flexDirection:"column",
  gap:"12px",
  border:"1px solid #ccc",
  width:"320px",
  padding:"25px",
  margin:"12px",
  borderRadius:"10px",
  background:"rgba(255,255,255,0.85)", // readable form
  boxShadow:"0 5px 15px rgba(0,0,0,0.2)"
}}
>

<h1 style={{marginBottom:"10px"}}>Login</h1>

<label>Enter Gmail</label>
<input 
type="email" 
placeholder='Enter Your Gmail' 
style={{
  width:"100%",
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>

<label>Enter Phone Number</label>
<input 
type="number" 
placeholder='Enter Your Phone Number' 
style={{
  width:"100%",
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>

<label>Password</label>
<input 
type="password" 
placeholder='Enter Your Password'
style={{
  width:"100%",
  padding:"8px",
  borderRadius:"5px",
  border:"1px solid #ccc"
}}
/>

    <Link to="/landing"
    className="btn btn-danger" 
style={{
  marginTop:"10px",
  width:"100%",
  padding:"10px",
  borderRadius:"5px",
  cursor:"pointer"
}}
    
    
    >Login</Link>


<span style={{fontSize:"14px", marginTop:"10px"}}>

Don't Have an Account? <Link to="/">Signup</Link>
</span>

</form>

</div>
</>
  )
}

export default Login
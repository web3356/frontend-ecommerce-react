import React from 'react'
import NaveBar from './Components/NaveBar'
import Signup from './Components/Signup'
import Login from './Components/Login'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Landing from './Components/Landing';
import Dress from './Components/Dress';
import Fashion from './Components/Fashion';
import Beauty from './Components/Beauty';
import Shoes from './Components/Shoes';
import Home from './Components/Home';
import Grocery from './Components/Grocery';
import Sports from './Components/Sports';
import Electronic from './Components/Electronic';

function App() {
  return (
    <BrowserRouter>
      <NaveBar />
      <Routes>
        <Route path='/' element={<Signup />} />
        <Route path='/login' element={<Login />} />
        <Route path='/landing' element={<Landing/>}/>
        <Route path='/dress' element={<Dress/>}/>
        <Route path='/fashion' element={<Fashion/>}/>
        <Route path='/beauty' element={<Beauty/>}/>
        <Route path='/shoes' element={<Shoes/>}/>
        <Route path='/home' element={<Home/>}/>
        <Route path='/grocery' element={<Grocery/>}/>
        <Route path='/sports' element={<Sports/>}/>
        <Route path='electronic' element={<Electronic/>}/>
        
      </Routes>
    </BrowserRouter>
  )
}

export default App
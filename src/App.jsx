
// import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   useEffect(()=>{
//     console.log("this is useEffect running")
//   },[count])

//   const addOne = ()=>{
//     setCount(count + 1)
//     console.log("the value of count is", count)
//   }

//   const sub =()=>{
//     setCount(count -1 )
//     console.log("the value of count is ",count)
//   }

//   return (
//     <>
//       <h1 className='text-red-100 flex position-center' >the value of count is :{count}</h1>
//       <div>
//         <button onClick={addOne}>Add + 1</button>
//       </div>

      
//       <div>
//         <button onClick={sub}>Sub - 1</button>

//         </div>
//     </>
//   )
// }

// export default App


import React from "react"
import{BrowserRouter,Route, Router, Routes} from "react-router-dom"
import Home from "./pages/Home/Home"
import About from "./pages/About/About"
import Contact from "./pages/Contact/Contact"
import Form from "./pages/Form/Form"
import Product from "./pages/product/product"
import ProductDetails from "./pages/product/productDetails"
import ProductUpdate from "./pages/product/ProductUpdate"
import Login from "./pages/Auth/Login"
import Mainlayout from "./components/Mainlayout"
import AdminLayout from "./components/AdminLayout"
import CreateProduct from "./pages/admin/Product/CreateProduct"
import Testing from "./pages/Testing/Testing"
import Testing2 from "./pages/Testing/Testing2"
import ZustandTesting from "./pages/Testing/ZustandTesting"


function App(){
  return (
    <>
    <BrowserRouter>
    <Routes>

      <Route path="/home" element={<Home/>} />
      <Route path="/about" element={<About/>} />
      <Route path="/contact" element={<Contact/>} />


      <Route path="" element={<Mainlayout/>}>
            <Route path="/login" element={<Login/>}/>
      </Route>


      <Route path="" element={<AdminLayout/>} >
          <Route path="/admin/product/createproduct"  element={<CreateProduct/>} />
          </Route>


      <Route path="/form" element={<Form/>} />
      <Route path="/product" element={<Product/>}/>
      <Route path="/product/:id" element={<ProductDetails/>} />
      <Route path="/productupdate/:id" element={<ProductUpdate/>} />
      {/* <Route path="/login" element={<Login/>}/> */}

      <Route path="/test" element={<Testing/>} />
      <Route path="/test2" element={<Testing2/>} />
      <Route path="/zustandtest" element={<ZustandTesting/>} />

    </Routes>
    </BrowserRouter>
    

    </>
  )
}

export default App

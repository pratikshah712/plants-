import { useEffect } from "react"
import Home from "./pages/Home"
import { BrowserRouter, Route, Routes } from "react-router-dom"
 
import About from "./pages/About"
import Product_detail from "./pages/Product_detail"
import Shop from "./pages/Shop"
import Contact from "./pages/Contact"
import Search from "./pages/Search"

 

function App() {
 
  
  return (
    <> 
 <BrowserRouter>
 <Routes>
  <Route path="/" element={<Home/>}/>
  <Route path="/about" element={<About/>}/>
  <Route path="/shop" element={<Shop/>}/>
    <Route path="/shop/:CategoryId" element={<Shop/>}/>

  <Route path="/contact" element={<Contact/>}/>
 
  <Route path="/productdetail/:id" element={<Product_detail/>}/>
  <Route path="/productdetail" element={<Product_detail/>}/>
  <Route path="*" element={<h1>404 Error Page Not Found</h1>}/>
 
 </Routes>
 </BrowserRouter>
  
    </>
  )
}

export default App

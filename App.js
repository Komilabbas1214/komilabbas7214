import { BrowserRouter, Route, Routes } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import React from 'react'
import Header from './Website/Component/Header'
import Footer from './Website/Component/Footer'
import Home from './Website/Pages/Home'
import About from './Website/Pages/About'
import Contact from './Website/Pages/Contact'
import Shop from './Website/Pages/Shop'
import Shop_single from './Website/Pages/Shop_single'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
import AHeader from "./Admin/Component/AHeader";
import AFooter from './Admin/Component/AFooter'
import Admin from './Admin/Pages/Admin'
import Add_categories from './Admin/Pages/Add_categories'
import Manage_categories from './Admin/Pages/Manage_categories'
import Add_products from './Admin/Pages/Add_products'
import Manage_products from './Admin/Pages/Manage_products'
import Manage_customers from './Admin/Pages/Manage_customers'
import Manage_contacts from './Admin/Pages/Manage_contact'
import Login from './Admin/Pages/Login'




function App() {
  return (
    <div>
     

      <BrowserRouter>
        <Routes>
               <Route path="/" element={<><Header /><Home /><Footer /></>}></Route>
          <Route path="/about" element={<><Header /><About/><Footer /></>}></Route>
          <Route path="/shop" element={<><Header /><Shop/><Footer /></>}></Route>
          <Route path="/contact" element={<><Header /><Contact/><Footer /></>}></Route>
            <Route path="/shop_single" element={<><Header /><Shop_single/><Footer /></>}></Route>
           <Route path="/Admin" element={<><AHeader /><Admin/><AFooter /></>}></Route>
          <Route path="/Add_categories" element={<><AHeader /><Add_categories/><AFooter /></>}></Route>
          <Route path="/Manage_categories" element={<><AHeader /><Manage_categories/><AFooter /></>}></Route>
           <Route path="/Add_products" element={<><AHeader /><Add_products/><AFooter /></>}></Route>
          <Route path="/Manage_products" element={<><AHeader /><Manage_products/><AFooter /></>}></Route>
          <Route path="/Manage_customers" element={<><AHeader /><Manage_customers/><AFooter /></>}></Route>
          <Route path="/Manage_contacts" element={<><AHeader /><Manage_contacts/><AFooter /></>}></Route>
          <Route path="/Login" element={<><Login/></>}></Route>
          
        </Routes>
      </BrowserRouter>

    
    </div>
  )
}

export default App
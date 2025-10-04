import React from 'react'
import './App.css'
import Navbar from './navbar'
import Main from './main1'
import Footer from './footer'
import { Routes, Route, useLocation } from "react-router-dom";
import DetailPage from './page/detailspage'
import Reserve from './page/reservepage';


function App() {

  const location = useLocation();
  const hideLayout = location.pathname === "/reserve";


  

  return (
    <>
    {!hideLayout && <Navbar />}
    <Routes>
      <Route path="/" element={<Main/>}/>
      <Route path="/:id" element={<DetailPage/>}/>
      <Route path="/reserve" element={<Reserve/>} />
    </Routes>
    {!hideLayout && <Footer />}
    </>
  )
}

export default App

import React from 'react'
import RevenueImage from '../Assets/Revenue.png'
import './Revenue.css'
import { FaLongArrowAltRight } from "react-icons/fa";
const Revenue = () => {
  return (
    <>
      <div style={{ width: "100vw", backgroundColor: "#eaeffa", display: "flex", justifyContent: "center", alignItems: "center", flexDirection: "column" }}>
        <p style={{ marginTop: "20px", fontSize: "1.5rem", fontWeight: "550" }}>Turn Your LinkedIn into a Revenue Engine.</p>
        <div style={{
          width: "85%",
          backgroundColor: "#088fbf",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          borderRadius: "10px",

          marginBottom: "50px"
        }}>
          <p style={{
            fontFamily: "Exo 2 Sans-serif",
            fontSize: "45px",
            fontWeight: "600",
            color: "#FFFFFF",
            textAlign: 'center',
          }}>Your LinkedIn Powerhouse for Smarter Lead Management</p>
          <img src={RevenueImage} style={{ borderStartEndRadius: "10px", borderEndEndRadius: "10px" }} />
        </div>
        <div className='btn-today'>
          <span className='me-3'>Get Started Today</span> <FaLongArrowAltRight /></div>
      </div>
    </>
  )
}

export default Revenue
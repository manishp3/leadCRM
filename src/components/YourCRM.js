import React from 'react'
import CrmIage from '../Assets/bg.png'
import './YourCRM.css'
import { FaLongArrowAltRight } from "react-icons/fa";
const YourCRM = () => {
  return (
    <>
      <div style={{
        marginBottom:"40px",
        display: "flex",
        flexDirection: "column", justifyContent: "center", alignItems: 'center'
      }}>
        <div style={{ width: "80%", textAlign: "center" }}>

          <p><strong>Your CRM, Now the Single Source of Truth.</strong></p>
          <p>Sync complete LinkedIn profiles and use our flexible field mapping to ensure every detail, from job history to contact info, populates exactly where you need it, creating a perfectly organized CRM automatically.</p>
          <img src={CrmIage} />
        </div>
        <div className='btn-crm'><span className='me-2'>Try LeadCRM Now  </span><FaLongArrowAltRight />
</div>
      </div>
    </>
  )
}

export default YourCRM
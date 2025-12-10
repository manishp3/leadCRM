import React from "react";
import "./Footer.css";
import { FaFacebookF, FaLinkedinIn, FaInstagram, FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { MdEmail, MdHelpCenter, MdMap, MdGroups } from "react-icons/md";
import { IoCall } from "react-icons/io5";

// import Logo from "../Assets/logo.png";
import Badge from "../Assets/performance.png";
import ChromeBadge from "../Assets/chrome.png";

const Footer = () => {
  return (
    <footer id='footer' className="footer-container">
      <div className="footer-grid">

        {/* Column 1 */}
        <div className="footer-column">
          <h2>LeadCRM</h2>
          {/* <img src={Logo} className="footer-logo" alt="leadcrm-logo" /> */}

          <p className="footer-text">
            LeadCRM helps sales teams connect their LinkedIn prospecting with their CRM workflow,
            saving time and increasing revenue through better data management and enrichment.
          </p>

          <div className="footer-socials">
            <span><FaFacebookF /></span>
            <span><FaXTwitter /></span>
            <span><FaLinkedinIn /></span>
            <span><FaInstagram /></span>
            <span><FaYoutube /></span>
          </div>

          <img src={Badge} className="footer-badge" alt="badge" />
        </div>

        {/* Column 2 – Integrations */}
        <div className="footer-column">
          <h3>Integrations</h3>
          <p>HubSpot</p>
          <p>Salesforce</p>
          <p>Pipedrive</p>
          <p>Zoho</p>
          <p>Copper CRM</p>
          <p>Google Sheets</p>
          <p>GohighLevel</p>
        </div>

        {/* Column 3 – Alternatives */}
        <div className="footer-column">
          <h3>Alternative</h3>
          <p>LeadCRM Alternatives</p>
          <p>Surfe Alternative</p>
          <p>Linkmatch Alternative</p>
          <p>Apollo.io Alternative</p>
          <p>Hublead Alternative</p>
        </div>

        {/* Column 4 – Resources */}
        <div className="footer-column">
          <h3>Resources</h3>
          <p>Sync LinkedIn Messages to Hubspot</p>
          <p>Sync LinkedIn Messages to Zoho</p>
          <p>Sync LinkedIn Messages to Pipedrive</p>
          <p>Sync LinkedIn Messages to Salesforce</p>
          <p>Sync LinkedIn Messages to Copper</p>
        </div>

        {/* Column 5 – Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>

          <div className="footer-contact-row">
            <MdEmail /> support@leadcrm.io
          </div>

          <div className="footer-contact-row">
            <IoCall /> +1 231-538-7466
          </div>

          <div className="footer-contact-row">
            <MdHelpCenter /> Help Center
          </div>

          <div className="footer-contact-row">
            <MdMap /> Roadmap
          </div>

          <div className="footer-contact-row">
            <MdGroups /> Partner Program
          </div>

          {/* Chrome Button */}
          <div className="footer-chrome-btn">
            Available in<br />Chrome
            <img src={ChromeBadge} alt="chrome" />
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <p className="footer-disclaimer">
        Disclaimer: LeadCRM is not endorsed or certified by LinkedIn. All LinkedIn™ logos and trademarks displayed on
        this tool are property of LinkedIn. LeadCRM is distributed AS IS. Your use of LeadCRM is at your own risk.
      </p>

      <p className="footer-copy">Copyright © 2025 LeadCRM. All Rights Reserved.</p>
    </footer>
  );
};

export default Footer;


// import React from 'react';
// import './Footer.css';

// const Footer = () => {
//   return (
//     <footer className="footer">
//       <div className="container">
//         <div className="footer-content">
//           <div className="footer-section footer-about">
//             <h3 className="footer-logo">LeadCRM</h3>
//             <p className="footer-description">
//               The all-in-one CRM platform that helps you manage leads, track sales, and grow your business faster.
//             </p>
//             <div className="social-links">
//               <a href="#facebook" aria-label="Facebook" className="social-link">
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
//                 </svg>
//               </a>
//               <a href="#twitter" aria-label="Twitter" className="social-link">
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
//                 </svg>
//               </a>
//               <a href="#linkedin" aria-label="LinkedIn" className="social-link">
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
//                 </svg>
//               </a>
//               <a href="#instagram" aria-label="Instagram" className="social-link">
//                 <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
//                   <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
//                 </svg>
//               </a>
//             </div>
//           </div>
//           <div className="footer-section">
//             <h4 className="footer-heading">Product</h4>
//             <ul className="footer-links">
//               <li><a href="#features">Features</a></li>
//               <li><a href="#pricing">Pricing</a></li>
//               <li><a href="#integrations">Integrations</a></li>
//               <li><a href="#updates">Updates</a></li>
//             </ul>
//           </div>
//           <div className="footer-section">
//             <h4 className="footer-heading">Company</h4>
//             <ul className="footer-links">
//               <li><a href="#about">About Us</a></li>
//               <li><a href="#careers">Careers</a></li>
//               <li><a href="#blog">Blog</a></li>
//               <li><a href="#contact">Contact</a></li>
//             </ul>
//           </div>
//           <div className="footer-section">
//             <h4 className="footer-heading">Resources</h4>
//             <ul className="footer-links">
//               <li><a href="#help">Help Center</a></li>
//               <li><a href="#docs">Documentation</a></li>
//               <li><a href="#api">API Reference</a></li>
//               <li><a href="#support">Support</a></li>
//             </ul>
//           </div>
//           <div className="footer-section">
//             <h4 className="footer-heading">Legal</h4>
//             <ul className="footer-links">
//               <li><a href="#privacy">Privacy Policy</a></li>
//               <li><a href="#terms">Terms of Service</a></li>
//               <li><a href="#security">Security</a></li>
//               <li><a href="#compliance">Compliance</a></li>
//             </ul>
//           </div>
//         </div>
//         <div className="footer-bottom">
//           <p>&copy; {new Date().getFullYear()} LeadCRM. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;

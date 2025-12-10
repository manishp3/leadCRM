import React, { useState, useEffect } from 'react';
import './Header.css';
import { IoMdLogOut } from "react-icons/io";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const handleDropdownEnter = (dropdownName) => {
    setActiveDropdown(dropdownName);
  };

  const handleDropdownLeave = () => {
    setActiveDropdown(null);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          {/* Logo */}
          <div className="logo">
            <a href="#home" className="logo-link" onClick={closeMobileMenu}>
              <span className="logo-text">LeadCRM</span>
            </a>
          </div>

          {/* Centered Desktop Navigation */}
          <nav className="nav-desktop">
            <ul className="nav-list">
              <li
                onMouseEnter={() => handleDropdownEnter('product')}
                onMouseLeave={handleDropdownLeave}
              >
                <a href="#product" className="nav-link">
                  Product
                  <svg className="dropdown-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <div className={`dropdown-container ${activeDropdown === 'product' ? 'active' : ''}`}>
                  <div className="dropdown-content">
                    <div className="dropdown-grid">

                      <div className="dropdown-column">
                        <h4 className="dropdown-title">Lead Management</h4>
                        <ul className="dropdown-list">
                          <li><a href="#">Lead Finder</a></li>
                          <li><a href="#">Lead Enrichment</a></li>
                          <li><a href="#">Lead Scoring</a></li>
                          <li><a href="#">Smart Routing</a></li>
                        </ul>
                      </div>

                      <div className="dropdown-column">
                        <h4 className="dropdown-title">CRM Integrations</h4>
                        <ul className="dropdown-list">
                          <li><a href="#">HubSpot</a></li>
                          <li><a href="#">Salesforce</a></li>
                          <li><a href="#">Zoho CRM</a></li>
                          <li><a href="#">Pipedrive</a></li>
                        </ul>
                      </div>

                      <div className="dropdown-column">
                        <h4 className="dropdown-title">Automation Tools</h4>
                        <ul className="dropdown-list">
                          <li><a href="#">Workflows</a></li>
                          <li><a href="#">Bulk Actions</a></li>
                          <li><a href="#">AI Suggestions</a></li>
                        </ul>
                      </div>

                    </div>


                  </div>
                </div>
              </li>

              <li><a href="#pricing" className="nav-link">Pricing</a></li>

              <li
                onMouseEnter={() => handleDropdownEnter('resources')}
                onMouseLeave={handleDropdownLeave}
              >
                <a href="#resources" className="nav-link">
                  Resources
                  <svg className="dropdown-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <div className={`dropdown-container dropdown-resources   ${activeDropdown === 'resources' ? 'active' : ''}`}>
                  <div className="dropdown-content">
                    <div className="dropdown-grid grid-small">
                      <div className="dropdown-column">

                        <ul className="dropdown-list">
                          <li><a href="#">Blog</a></li>
                          <li><a href="#">API Documentation Guides</a></li>
                          <li><a href="#">LeadCRM Alternatives</a></li>
                          <li><a href="#">LinkedIn CRM Integration</a></li>
                          <li><a href="#">Lead Export Guide</a></li>
                          <li><a href="#">HubSpot Guide</a></li>
                          <li><a href="#">FAQs</a></li>
                        </ul>
                      </div>
                    </div>

                  </div>
                </div>
              </li>

              <li
                onMouseEnter={() => handleDropdownEnter('company')}
                onMouseLeave={handleDropdownLeave}
              >
                <a href="#company" className="nav-link">
                  Company
                  <svg className="dropdown-icon" width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 4.5L6 7.5L9 4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
                <div className={`dropdown-container dropdown-small ${activeDropdown === 'company' ? 'active' : ''}`}>
                  
                  <div className="dropdown-content">
                    <div className="dropdown-grid grid-small">
                      <div className="dropdown-column">

                        <ul className="dropdown-list">
                          <li><a href="#mission">About Us</a></li>
                          <li><a href="#team">Contact Us</a></li>
                        </ul>

                      </div>

                    </div>

                  </div>
                </div>
              </li>
            </ul>
          </nav>

          {/* CTA Buttons */}
          <div className="header-cta">
            <a href="#signup" className=" btn btn-light btn-signup">Get Free Account</a>
            <a href="#login" className="btn btn-light btn-login"> <IoMdLogOut />{"  "}LogIn</a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`mobile-menu-toggle ${isMobileMenuOpen ? 'active' : ''}`}
            onClick={toggleMobileMenu}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Mobile Navigation */}
        <nav className={`nav-mobile ${isMobileMenuOpen ? 'open' : ''}`}>
          <ul className="nav-list-mobile">
            <li>
              <a href="#product" className="nav-link" onClick={closeMobileMenu}>
                Product
                <span className="mobile-expand">+</span>
              </a>
              <div className="mobile-dropdown">
                <a href="#lead-finder" onClick={closeMobileMenu}>Lead Finder</a>
                <a href="#automation" onClick={closeMobileMenu}>Automation</a>
                <a href="#analytics" onClick={closeMobileMenu}>Analytics</a>
              </div>
            </li>
            <li>
              <a href="#pricing" className="nav-link" onClick={closeMobileMenu}>Pricing</a>
            </li>
            <li>
              <a href="#resources" className="nav-link" onClick={closeMobileMenu}>
                Resources
                <span className="mobile-expand">+</span>
              </a>
              <div className="mobile-dropdown">
                <a href="#blogs" onClick={closeMobileMenu}>Blogs</a>
                <a href="#guides" onClick={closeMobileMenu}>Guides</a>
                <a href="#community" onClick={closeMobileMenu}>Community</a>
              </div>
            </li>
            <li>
              <a href="#company" className="nav-link" onClick={closeMobileMenu}>
                Company
                <span className="mobile-expand">+</span>
              </a>
              <div className="mobile-dropdown">
                <a href="#about" onClick={closeMobileMenu}>About Us</a>
                <a href="#careers" onClick={closeMobileMenu}>Careers</a>
                <a href="#contact" onClick={closeMobileMenu}>Contact</a>
              </div>
            </li>
            <li>
              <a href="#login" style={{ borderRadius: "10px" }} className="nav-link" onClick={closeMobileMenu}>Log In</a>
            </li>
            <li>
              <a href="#signup" className="btn-signup-mobile" onClick={closeMobileMenu}>Get Started</a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
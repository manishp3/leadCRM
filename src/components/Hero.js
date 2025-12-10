import React from 'react';
import './Hero.css';
import rocket from '../Assets/rocket-icon.svg'
import { FaChrome } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
const Hero = () => {
  return (
    // <section id="home" id='hero' className="hero ">
    <section id='hero' className="hero ">
      <div className="container">
        <div
          style={{
            width: "100vw",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            fontWeight: "bold",
            color: "gray"
            // height: "100vh",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid blue",
              borderRadius: "50px",
              padding: "10px 20px",
            }}
          >
            <img
              src={rocket}
              alt="rocket"
              style={{
                width: "25px", height: "25px",
                marginRight: "10px"
              }}
            />
            <span>Stop Juggling Tabs. Start Closing Deals.</span>
          </div>
        </div>
        <div className="hero-content">
          <div className="hero-text">


            <h1 className="hero-title">
              LinkedIn Leads,Instantly <span className="gradient-text"> Synced.</span>
            </h1>

            {/* Description */}
            <p className="hero-description">
              LeadCRM embeds your CRM directly into LinkedIn, automating prospect syncing and data enrichment in one click.
            </p>

            {/* Integration Badges */}


            {/* Ratings */}
            <div className="ratings-section">
              <div className="rating-item">
                <div className="rating-text">
                  <span className="rating-score svg-item"><svg
                    width="24px"
                    height="24px"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="#000000"
                  >
                    <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                    <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                    <g id="SVGRepo_iconCarrier">
                      <g fill="none" fillRule="evenodd">
                        <path
                          fill="#4285F4"
                          d="M11.9733005,16.4144516 C9.59429509,16.4144516 7.65884342,14.4788121 7.65884342,12.0999945 C7.65884342,9.72075429 9.59429509,7.78530262 11.9733005,7.78530262 C14.3523059,7.78530262 16.2879454,9.72075429 16.2879454,12.0999945 C16.2879924,14.4788121 14.3523529,16.4144516 11.9733005,16.4144516 L11.9733005,16.4144516 Z"
                        />
                        <path
                          fill="#4AAE48"
                          d="M13.7910066,17.1810894 C13.1872494,17.4007528 12.5549364,17.5116882 11.9068426,17.5116882 C10.6352186,17.5116882 9.39370022,17.0652225 8.41129728,16.2548117 C7.61431896,15.5972306 7.02033082,14.7318218 6.69297277,13.7500294 L6.691235,13.7442055 L1.93641793,5.50854377 C0.228238232,8.1357683 -0.377867323,11.2684017 0.230163868,14.3493248 C0.849467072,17.4870306 2.65331799,20.1955546 5.30970885,21.9764857 C6.69353637,22.9040785 8.22657716,23.5227711 9.86735961,23.8160783 L13.7910066,17.1810894 L13.7910066,17.1810894 Z"
                        />
                        <path
                          fill="#EA3939"
                          d="M22.7599128,6.70666487 C19.7903479,0.731840215 12.5393434,-1.70437065 6.56465968,1.26519432 C5.01832731,2.03375777 3.65958002,3.12347966 2.57441389,4.45616042 L6.59105498,11.413435 C6.85172029,9.39264477 8.25048322,7.60626547 10.3219975,6.95469613 C10.8217704,6.79763941 11.341739,6.71403864 11.865371,6.70666487 L22.7599128,6.70666487 Z"
                        />
                        <path
                          fill="#FED14B"
                          d="M11.9264747,24 C14.936431,24 17.8171819,22.8712018 20.0368292,20.8218558 C22.2681243,18.7619893 23.6231612,15.9588274 23.8523118,12.9290041 C23.983349,11.1937716 23.7261592,9.41711443 23.1082181,7.78530262 L15.2520944,7.78530262 C16.5738788,8.83162726 17.3494403,10.4306093 17.3416908,12.1250278 C17.3360548,13.3449884 16.9177692,14.5439079 16.1598672,15.5064909 L11.1518525,23.9751076 C11.4097938,23.9916399 11.6696606,24 11.926052,24 L11.9264747,24 L11.9264747,24 Z"
                        />
                      </g>
                    </g>
                  </svg></span>

                </div>
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="#FFD700" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 0L13.09 6.583L20 7.64L15 12.77L16.18 20L10 16.583L3.82 20L5 12.77L0 7.64L6.91 6.583L10 0Z" fill="#FFD700" />
                    </svg>
                  ))}
                </div>
                5/5
              </div>
              <div className="rating-item">
                <div className="rating-text">
                  <span className="rating-score svg-item">
                    <svg
                      height="24px"
                      width="24px"
                      viewBox="0 0 511.999 511.999"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="#000000"
                    >
                      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                      <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
                      <g id="SVGRepo_iconCarrier">
                        <g>
                          <path
                            style={{ fill: '#32BBFF' }}
                            d="M382.369,175.623C322.891,142.356,227.427,88.937,79.355,6.028 C69.372-0.565,57.886-1.429,47.962,1.93l254.05,254.05L382.369,175.623z"
                          />
                          <path
                            style={{ fill: '#32BBFF' }}
                            d="M47.962,1.93c-1.86,0.63-3.67,1.39-5.401,2.308C31.602,10.166,23.549,21.573,23.549,36v439.96 c0,14.427,8.052,25.834,19.012,31.761c1.728,0.917,3.537,1.68,5.395,2.314L302.012,255.98L47.962,1.93z"
                          />
                          <path
                            style={{ fill: '#32BBFF' }}
                            d="M302.012,255.98L47.956,510.035c9.927,3.384,21.413,2.586,31.399-4.103 c143.598-80.41,237.986-133.196,298.152-166.746c1.675-0.941,3.316-1.861,4.938-2.772L302.012,255.98z"
                          />
                        </g>
                        <path
                          style={{ fill: '#2C9FD9' }}
                          d="M23.549,255.98v219.98c0,14.427,8.052,25.834,19.012,31.761c1.728,0.917,3.537,1.68,5.395,2.314 L302.012,255.98H23.549z"
                        />
                        <path
                          style={{ fill: '#29CC5E' }}
                          d="M79.355,6.028C67.5-1.8,53.52-1.577,42.561,4.239l255.595,255.596l84.212-84.212 C322.891,142.356,227.427,88.937,79.355,6.028z"
                        />
                        <path
                          style={{ fill: '#D93F21' }}
                          d="M298.158,252.126L42.561,507.721c10.96,5.815,24.939,6.151,36.794-1.789 c143.598-80.41,237.986-133.196,298.152-166.746c1.675-0.941,3.316-1.861,4.938-2.772L298.158,252.126z"
                        />
                        <path
                          style={{ fill: '#FFD500' }}
                          d="M488.45,255.98c0-12.19-6.151-24.492-18.342-31.314c0,0-22.799-12.721-92.682-51.809l-83.123,83.123 l83.204,83.205c69.116-38.807,92.6-51.892,92.6-51.892C482.299,280.472,488.45,268.17,488.45,255.98z"
                        />
                        <path
                          style={{ fill: '#FFAA00' }}
                          d="M470.108,287.294c12.191-6.822,18.342-19.124,18.342-31.314H294.303l83.204,83.205 C446.624,300.379,470.108,287.294,470.108,287.294z"
                        />
                      </g>
                    </svg></span>

                </div>
                <div className="stars">
                  {[...Array(5)].map((_, i) => (
                    <svg key={i} width="20" height="20" viewBox="0 0 20 20" fill="#FFD700" xmlns="http://www.w3.org/2000/svg">
                      <path d="M10 0L13.09 6.583L20 7.64L15 12.77L16.18 20L10 16.583L3.82 20L5 12.77L0 7.64L6.91 6.583L10 0Z" fill="#FFD700" />
                    </svg>
                  ))}
                </div>
                5/5
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="hero-cta">
              <div className="rating-item-btn" style={{ backgroundColor: "black", color: "white", cursor: 'pointer' }}>
                <div>
                  <span>Available in</span>
                  <br />
                  <span >Chrome Web Store</span>
                </div>
                <div className="rating-text">
                  <svg width="32px" height="32px" viewBox="0 0 48 48" version="1.1" xmlns="http://www.w3.org/2000/svg" fill="#000000"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <title>chrome-color</title> <desc>Created with Sketch.</desc> <defs> </defs> <g id="Icons" stroke="none" stroke-width="1" fill="none" fill-rule="evenodd"> <g id="Color-" transform="translate(-400.000000, -1043.000000)"> <g id="chrome" transform="translate(400.000000, 1043.000000)"> <path d="M5.7954035,8.36130434 C16.9522782,-4.62351526 37.639151,-2.06037988 45.3727574,13.1072081 C39.9288251,13.1091897 31.4040328,13.1055761 26.786937,13.1072081 C23.4382318,13.1083738 21.2761308,13.0322537 18.9347285,14.2648621 C16.1820632,15.7138239 14.1051274,18.3997073 13.3801164,21.5544341 L5.7954035,8.36130434 L5.7954035,8.36130434 Z" id="chrome-icon-path" fill="#EA4335"> </path> <path d="M16.015461,23.9991346 C16.015461,28.3998753 19.5936811,31.9800817 23.9919804,31.9800817 C28.3901632,31.9800817 31.9683834,28.3998753 31.9683834,23.9991346 C31.9683834,19.5985104 28.3901632,16.0181875 23.9919804,16.0181875 C19.5936811,16.0181875 16.015461,19.5985104 16.015461,23.9991346 L16.015461,23.9991346 Z" id="chrome-icon-path" fill="#4285F4"> </path> <path d="M27.0876366,34.4456482 C22.6105798,35.7761751 17.371347,34.3006354 14.5014777,29.3468879 C12.3108329,25.5655987 6.52286114,15.4823164 3.89206021,10.8973955 C-5.32185953,25.0194695 2.61924235,44.2642006 19.3464574,47.5489026 L27.0876366,34.4456482 L27.0876366,34.4456482 Z" id="chrome-icon-path" fill="#34A853"> </path> <path d="M31.4014697,16.0181875 C35.1303309,19.4863704 35.9427207,25.102234 33.4168909,29.4566966 C31.5138971,32.7374352 25.4402549,42.9884614 22.4966379,47.9523505 C39.730883,49.0147671 52.2944399,32.1238121 46.6195946,16.0181875 L31.4014697,16.0181875 L31.4014697,16.0181875 Z" id="chrome-icon-path" fill="#FBBC05"> </path> </g> </g> </g> </g></svg>
                </div>
              </div>
              {/* <a
                href="https://chromewebstore.google.com/detail/leadcrm"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-chrome-store"
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 4C7.79086 4 6 5.79086 6 8C6 10.2091 7.79086 12 10 12C12.2091 12 14 10.2091 14 8C14 5.79086 12.2091 4 10 4Z" fill="#4285F4" />
                  <path d="M2 10C2 5.58172 5.58172 2 10 2C14.4183 2 18 5.58172 18 10C18 14.4183 14.4183 18 10 18C5.58172 18 2 14.4183 2 10Z" stroke="#4285F4" strokeWidth="2" />
                  <path d="M16 8C16 11.3137 13.3137 14 10 14C6.68629 14 4 11.3137 4 8" stroke="#4285F4" strokeWidth="2" />
                </svg>
                Available in Chrome Web Store
              </a> */}
              <a href="#signup" className="btn-primary-hero">
                Get Your Account Now!
              </a>
            </div>
          </div>

          {/* Visual Section - LinkedIn Integration Demo */}

        </div>
      </div>

    </section>
  );
};

export default Hero;
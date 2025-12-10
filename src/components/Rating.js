import React from "react";
import "./Rating.css";

import { FaStar } from "react-icons/fa";

import { SiCapterra, SiG2 } from "react-icons/si";
import { FcGoogle } from "react-icons/fc";
import { IoLogoGooglePlaystore } from "react-icons/io5";
import { TbBrandAdobeIllustrator } from "react-icons/tb";



import Avatar1 from "../Assets/avtar.jpeg";
import Avatar2 from "../Assets/avtar2.jpeg";
import Avatar3 from "../Assets/avtar3.png";

const Rating = () => {
    return (
        <div className="t-container">
            <h1 className="t-title">See Why Top Performers Choose LeadCRM</h1>

            <div className="t-row">

                {/* ------------ CARD 1 ------------ */}
                <div className="t-card">
                    <p className="t-text">
                        “It’s been a really positive experience overall. I use LeadCRM to
                        build qualified leads from LinkedIn and sync them into HubSpot.
                        The platform has saved me hours of manual work every week. Their
                        customer support is fast, knowledgeable, and genuinely helpful.”
                    </p>

                    <div className="t-rating">
                        <IoLogoGooglePlaystore />

                        {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="t-star" />
                        ))}
                    </div>

                    <div className="t-footer">
                        <div>
                            <h3 className="t-name">Olivia M.</h3>
                            <p className="t-platform">On Capterra</p>
                        </div>
                        <img src={Avatar1} alt="avatar" className="t-avatar" />
                    </div>
                </div>

                {/* ------------ CARD 2 ------------ */}
                <div className="t-card">
                    <p className="t-text">
                        “Keeps Me Organized. I never lose track of a lead now that I can
                        see and create tasks right in LinkedIn. The enrichment is excellent,
                        and when it misses anything, integrations fill in the gaps.”
                    </p>

                    <div className="t-rating">
                        <FcGoogle />

                        {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="t-star" />
                        ))}
                    </div>

                    <div className="t-footer">
                        <div>
                            <h3 className="t-name">Paul Kevin</h3>
                            <p className="t-platform">On Google</p>
                        </div>
                        <img src={Avatar2} alt="avatar" className="t-avatar" />
                    </div>
                </div>

                {/* ------------ CARD 3 ------------ */}
                <div className="t-card">
                    <p className="t-text">
                        “Hunter.io Integration is great! I love that LeadCRM uses multiple
                        sources. If one source doesn’t have the data, the next one does.
                        Message templates help me send quick, consistent messages.”
                    </p>

                    <div className="t-rating">
                        <TbBrandAdobeIllustrator />

                        {[...Array(5)].map((_, i) => (
                            <FaStar key={i} className="t-star" />
                        ))}
                    </div>

                    <div className="t-footer">
                        <div>
                            <h3 className="t-name">Ruthie Smith</h3>
                            <p className="t-platform">On G2</p>
                        </div>
                        <img src={Avatar3} alt="avatar" className="t-avatar" />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Rating;

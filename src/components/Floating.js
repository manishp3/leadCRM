import React, { useEffect, useState } from 'react';
import './Floating.css';
import { IoMdTime } from "react-icons/io";
import { FaRegCreditCard } from "react-icons/fa";
import Avatar1 from "../Assets/avtar.jpeg";
import Avatar2 from "../Assets/avtar2.jpeg";
import Avatar3 from "../Assets/avtar3.png";

const Floating = () => {
    const [hidden, setHidden] = useState(false);

    useEffect(() => {
        const targets = [
            document.getElementById("header"),
            document.getElementById("hero"),
            document.getElementById("footer")
        ];

        const observer = new IntersectionObserver(
            (entries) => {
                const anyVisible = entries.some(entry => entry.isIntersecting);
                setHidden(anyVisible);
            },
            { threshold: 0.1 }
        );

        targets.forEach(t => t && observer.observe(t));

        return () => observer.disconnect();
    }, []);

    if (hidden) return null;

    return (
        <div
          className={`floating-box ${hidden ? "floating-hidden" : ""}`}
            style={{
                position: "fixed",
                bottom: "30px",
                left: "50%",
                transform: "translateX(-50%)",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                boxShadow: "1px 0.5px 5px rgba(0,0,0,0.3)",
                borderRadius: "15px",
                zIndex: 9999
            }}
        >
            <div
                style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "whitesmoke",
                    width: "45vw",
                    borderRadius: "15px",
                    flexDirection: "column",
                    padding: "10px 0"
                }}
            >
                {/* Top Section */}
                <div
                    style={{
                        backgroundColor: "#ffeefe",
                        width: "95%",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        borderRadius: "10px",
                        padding: "10px",
                        gap: "12px"
                    }}
                >
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <img src={Avatar1} className="imgStyle" />
                        <img src={Avatar2} className="imgStyle" style={{ marginLeft: "-10px" }} />
                        <img src={Avatar3} className="imgStyle" style={{ marginLeft: "-10px" }} />
                    </div>

                    <p className="me-2" style={{ margin: 0, color: "black", fontWeight: 500 }}>
                        Ready for a perfectly organized CRM?
                    </p>

                    <p className="btn-primary me-2" style={{ margin: 0 }}>
                        Get Started for Free
                    </p>
                </div>

                {/* Footer */}
                <div
                    style={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "100%",
                        marginTop: "6px"
                    }}
                >
                    <div className="me-4 text-muted" style={{ display: "flex", alignItems: "center" }}>
                        <FaRegCreditCard fontSize={20} className="me-2" />
                        <span><strong>No Credit Card </strong> Required</span>
                    </div>

                    <div className="text-muted" style={{ display: "flex", alignItems: "center" }}>
                        <IoMdTime className="me-2" fontSize={20} />
                        <span><strong>Forever Free </strong> Account</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Floating;

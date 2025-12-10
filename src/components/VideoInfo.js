import React from 'react';
import './VideoInfo.css'
import leftImage from '../Assets/left.png'
import rightImage from '../Assets/right.png'
import { RxCross1 } from "react-icons/rx";


const VideoInfo = () => {
    const SVGS = {
        svg_brain: <svg
            width="24px"
            height="24px"
            viewBox="0 0 36 36"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            role="img"
            preserveAspectRatio="xMidYMid meet"
            fill="#000000"
        >
            <g strokeWidth="0"></g>
            <g strokeLinecap="round" strokeLinejoin="round"></g>

            <g>
                <path
                    fill="#EA596E"
                    d="M29.896 26.667c.003.283-.07.653-.146.958c-.531 2.145-2.889 4.552-6.208 4.333c-3.008-.198-5.458-1.642-5.458-3.667s2.444-3.667 5.458-3.667s6.335.018 6.354 2.043z"
                />
                <path
                    fill="#DD2E44"
                    d="M23.542 24.964c-1.619 0-5.314.448-6.162.448c-1.498 0-2.713.94-2.713 2.1c0 .558.286 1.062.744 1.438c0 0 1.006 1.009 2.818.525c.793-.212 2.083-1.786 4.354-2.036c1.131-.125 3.25.75 6.974.771c.16-.344.193-.583.193-.583c0-2.027-3.194-2.663-6.208-2.663z"
                />
                <path
                    fill="#F4ABBA"
                    d="M29.75 27.625s2.184-.443 3.542-2.229c1.583-2.083 1.375-4.312 1.375-4.312c1.604-3-.5-5.813-.5-5.813C33.958 12.104 32 10.792 32 10.792c-1.271-3.021-4.083-3.833-4.083-3.833c-2.208-2.583-6.125-2.5-6.125-2.5s-3.67-1.345-8.708.167c-.833.25-3.625.833-5.667 2.083C.981 10.649.494 16.793.584 17.792C1.083 23.375 5 24.375 7.5 24.958c.583 1.583 2.729 4.5 6.583 3.417c4.75-.833 6.75-2.25 7.917-2.25s4.417 1.25 7.75 1.5z"
                />
                <g fill="#EA596E">
                    <path d="M17.737 18.648c2.328-1.255 3.59-1.138 4.704-1.037c.354.032.689.057 1.028.055c1.984-.045 3.591-.881 4.302-1.69a.501.501 0 0 0-.752-.661c-.548.624-1.899 1.313-3.573 1.351c-.3.009-.601-.021-.913-.05c-1.195-.111-2.679-.247-5.271 1.152c-.665...
      " />

                </g>
            </g>
        </svg>,
        svg_contact: <svg
            fill="#000000"
            width="24px"
            height="24px"
            viewBox="0 0 24 24"
            id="contact-book"
            data-name="Line Color"
            xmlns="http://www.w3.org/2000/svg"
            className="icon line-color"
        >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
                <path
                    id="secondary"
                    d="M21,7H19V9h2Zm0,6H19v2h2ZM11,8a2,2,0,1,0,2,2A2,2,0,0,0,11,8Zm3,7a3,3,0,0,0-3-3h0a3,3,0,0,0-3,3v1h6Z"
                    style={{
                        fill: "none",
                        stroke: "#2ca9bc",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                    }}
                />
                <rect
                    id="primary"
                    x="3"
                    y="3"
                    width="16"
                    height="18"
                    rx="1"
                    style={{
                        fill: "none",
                        stroke: "#000000",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 2,
                    }}
                />
            </g>
        </svg>
        ,
        svg_book: <svg
            width="24px"
            height="24px"
            viewBox="0 0 1024 1024"
            className="icon"
            xmlns="http://www.w3.org/2000/svg"
            fill="#000000"
        >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
                <path
                    d="M202.4 32c-34.4 0-61.6 28-61.6 61.6v812.8c0 34.4 28 61.6 61.6 61.6h681.6V32H202.4z"
                    fill="#72B6D3"
                />
                <path
                    d="M264 32h-61.6c-34.4 0-61.6 28-61.6 61.6v812.8c0 34.4 28 61.6 61.6 61.6H264V32z"
                    fill="#090C10"
                />
                <path
                    d="M195.2 848h686.4v116.8H195.2c-28.8 0-52.8-26.4-52.8-58.4s23.2-58.4 52.8-58.4z"
                    fill="#FFFFFF"
                />
                <path
                    d="M884 976.8H202.4c-38.4 0-69.6-31.2-69.6-69.6V93.6c0-38.4 31.2-69.6 69.6-69.6h681.6c4.8 0 8 3.2 8 8v936.8c0 4-4 8-8 8zM202.4 40c-29.6 0-53.6 24-53.6 53.6v812.8c0 29.6 24 53.6 53.6 53.6h673.6V40H202.4z"
                    fill="#6A576D"
                />
                <path
                    d="M140 914.4c-4.8 0-8-3.2-8-8V93.6c0-38.4 31.2-69.6 69.6-69.6H264c4.8 0 8 3.2 8 8v812.8c0 4.8-3.2 8-8 8h-61.6c-29.6 0-53.6 24-53.6 53.6-0.8 4.8-4 8-8.8 8zM202.4 40c-29.6 0-53.6 24-53.6 53.6v768c12.8-15.2 32-25.6 53.6-25.6H256V40h-53.6z"
                    fill="#6A576D"
                />
                <path d="M260.8 898.4h47.2V992h-47.2z" fill="#F1ED7B" />
                <path
                    d="M308 1000h-47.2c-4.8 0-8-3.2-8-8v-93.6c0-4.8 3.2-8 8-8h47.2c4.8 0 8 3.2 8 8V992c0 4.8-4 8-8 8z m-39.2-16h31.2v-77.6h-31.2v77.6z"
                    fill="#6A576D"
                />
                <path
                    d="M692 453.6H449.6c-34.4 0-62.4-28-62.4-62.4V281.6c0-34.4 28-62.4 62.4-62.4h242.4c34.4 0 62.4 28 62.4 62.4v109.6c0 34.4-28 62.4-62.4 62.4z"
                    fill="#FFFFFF"
                />
                <path
                    d="M692 461.6H449.6c-38.4 0-70.4-31.2-70.4-70.4V281.6c0-38.4 31.2-70.4 70.4-70.4h242.4c38.4 0 70.4 31.2 70.4 70.4v109.6c0 38.4-32 70.4-70.4 70.4zM449.6 227.2c-29.6 0-54.4 24-54.4 54.4v109.6c0 29.6 24 54.4 54.4 54.4h242.4c29.6 0 54.4-24 54.4-54.4V281.6c0-29.6-24-54.4-54.4-54.4H449.6zM884 852.8H264c-4.8 0-8-3.2-8-8s3.2-8 8-8h620c4.8 0 8 3.2 8 8s-4 8-8 8z"
                    fill="#6A576D"
                />
            </g>
        </svg>
        ,
        svg_sync: <svg
            version="1.1"
            id="Uploaded_to_svgrepo_com"
            xmlns="http://www.w3.org/2000/svg"
            xmlnsXlink="http://www.w3.org/1999/xlink"
            width="24px"
            height="24px"
            viewBox="0 0 32 32"
            fill="#000000"
        >
            <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
            <g id="SVGRepo_tracerCarrier" strokeLinecap="round" strokeLinejoin="round"></g>
            <g id="SVGRepo_iconCarrier">
                <style type="text/css">{`
      .pictogram_een { fill: #F4D6B0; }
      .pictogram_twee { fill: #F8AD89; }
      .pictogram_vijf { fill: #01A59C; }
      .pictogram_zes { fill: #0C6667; }
      .st0 { fill: #F27261; }
      .st1 { fill: #E54D2E; }
      .st2 { fill: none; }
      .st3 { fill: #0C6667; }
    `}</style>

                <g>
                    <circle className="pictogram_vijf" cx="16.086" cy="16" r="16"></circle>

                    <path
                        className="pictogram_zes"
                        d="M9.306,25.818l-1.494-2.07l1.805-1.806l0.554-0.554l-1.402-1.401l-2.122-2.121l2.122-2.122
          l4.121-4.122c0.833-0.834,1.936-1.294,3.112-1.313V0C7.163,0,0,7.163,0,16s7.163,16,16,16v-2.706
          C13.363,29.27,10.864,27.977,9.306,25.818z"
                    ></path>

                    <path
                        className="pictogram_twee"
                        d="M17.224,15.725c0.47-0.589,0.454-1.438-0.091-1.984c-0.586-0.586-1.536-0.586-2.121,0l-4.123,4.123
          c0.016,0.016,3.53,3.516,3.513,3.532l0.609,0.609c0.586,0.586,1.536,0.586,2.121,0c0.586-0.586,0.586-1.535,0-2.121l-1.271-1.271
          c0.07-0.006,0.138-0.021,0.21-0.021c1.297,0,2.353,1.056,2.353,2.353s-1.056,2.353-2.353,2.353c-0.964,0-1.792-0.584-2.155-1.415
          l-2.178,2.179c0.973,1.348,2.547,2.236,4.333,2.236c2.952,0,5.353-2.401,5.353-5.353C21.425,18.39,19.622,16.254,17.224,15.725z"
                    ></path>

                    <path
                        className="pictogram_een"
                        d="M25.282,12.417c0.082-0.218,0.132-0.452,0.132-0.699c0-1.105-0.895-2-2-2
          c-0.222,0-0.433,0.045-0.633,0.112c-0.049-1.275-0.546-2.534-1.521-3.509c-2.062-2.062-5.406-2.062-7.469,0
          c-0.115,0.115-0.209,0.243-0.312,0.366c-0.227-0.032-0.453-0.063-0.689-0.063c-2.761,0-5,2.239-5,5
          c0,0.244,0.023,0.482,0.057,0.715H7.708c-1.105,0-2,0.895-2,2V15c0,1.043,0.801,1.889,1.82,1.982l5.363-5.362
          c0.846-0.849,1.977-1.318,3.181-1.318c1.202,0,2.333,0.468,3.183,1.318c0.632,0.633,1.037,1.412,1.209,2.234
          c1.241,0.775,2.253,1.868,2.946,3.146h1.353c1.105,0,2-0.895,2-2v-0.66C26.762,13.417,26.133,12.648,25.282,12.417z"
                    ></path>
                </g>
            </g>
        </svg>
        ,

    }
    return (
        <>
            <div
                style={{
                    width: "100vw",
                    height: "100vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    backgroundColor: "#f8f8f8",
                    flexDirection: "column"
                }}
            >
                <div style={{ border: "1px solid gray", borderRadius: "10px", overflow: "hidden" }}>
                    <iframe
                        width="849"
                        height="478"
                        src="https://www.youtube.com/embed/XhPcbBb-CTQ?rel=0"
                        title="LeadCRM Product Intro – Turn LinkedIn Profiles into CRM-Ready Leads Automatically"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                        referrerPolicy="strict-origin-when-cross-origin"
                        allowFullScreen
                    ></iframe>
                </div>

            </div>
            <div className="comparison-container">
    <h2 className="comparison-title">
        Stop Letting a Broken Workflow Dictate Your Sales Results.
    </h2>
    
    <div className="comparison-grid">
        {/* VS Line Container */}
        <div className="vs-line-container">
            <div className="vs-line"></div>
            <div className="vs-badge">VS</div>
        </div>
        
        {/* Left Side - Without LeadCRM */}
        <div className="comparison-card left-card">
            <img src={leftImage} alt="Without LeadCRM" className="comparison-image" />
            <h3 className="card-title">Without LeadCRM</h3>
            <ul className="card-list">
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <RxCross1 fontSize={22} color='red' strokeWidth={1} /> 
                            Manual Data Entry
                        </strong>
                        <span className="badge">3+ Hours wasted daily</span>
                    </div>
                    <p>Copying LinkedIn contacts to CRM manually plus losing conversation history</p>
                </li>
                
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <RxCross1 fontSize={22} color='red' strokeWidth={1} /> 
                            Incomplete Data
                        </strong>
                        <span className="badge">60% Data Incomplete</span>
                    </div>
                    <p>LinkedIn profiles missing Email and Phones from 700M+ Database</p>
                </li>
                
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <RxCross1 fontSize={22} color='red' strokeWidth={1} /> 
                            No CRM Visibility
                        </strong>
                        <span className="badge">Zero context available</span>
                    </div>
                    <p>Can't see existing CRM contacts when browsing LinkedIn profiles</p>
                </li>
                
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <RxCross1 fontSize={22} color='red' strokeWidth={1} />
                            Limited Productivity
                        </strong>
                        <span className="badge">No smart assistance</span>
                    </div>
                    <p>Writing messages manually plus no AI assistant for reply, Invite or comments.</p>
                </li>
            </ul>
        </div>
        
        {/* Right Side - With LeadCRM */}
        <div className="comparison-card right-card">
            <img src={rightImage} alt="With LeadCRM" className="comparison-image" />
            <h3 className="card-title">With LeadCRM</h3>
            <ul className="card-list">
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            {SVGS.svg_sync}{"  "}
                            Complete Bi-Directional Sync
                        </strong>
                        <span className="badge success">4+ Hours/day Saved</span>
                    </div>
                    <p>Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.</p>
                </li>
                
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            {SVGS.svg_contact}{"  "}
                            700M+ Contacts + Enrichment
                        </strong>
                    </div>
                    <p>Get verified emails and phone numbers from a vast global database.</p>
                </li>
                
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            {SVGS.svg_book}{"  "} CRM Overlay on LinkedIn
                        </strong>
                    </div>
                    <p>See full CRM insights directly on LinkedIn profiles without switching tabs.</p>
                </li>
                
                <li>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "0.5rem" }}>
                        <strong style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            {SVGS.svg_brain}{"  "}AI Response + Templates + Bulk Exports
                        </strong>
                    </div>
                    <p>Save time with AI-crafted replies, pre-built templates, and one-click data exports.</p>
                </li>
            </ul>
        </div>
    </div>
    
    <button className="btn-primary-video">Get a Free Account Now!</button>
</div>
        </>
    )
}

export default VideoInfo;

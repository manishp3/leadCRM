import React, { useState } from 'react';
import './Sales.css';
import { FaDatabase, FaSyncAlt, FaFileExport, FaRobot } from 'react-icons/fa';
import sales_1 from '../Assets/sales_1.png'
import sales_2 from '../Assets/sales_2.png'
import sales_3 from '../Assets/sales_3.png'
import sales_4 from '../Assets/sales_4.png'
import sales_5 from '../Assets/sales_5.png'
import sales_6 from '../Assets/sales_6.png'
import sales_7 from '../Assets/sales_7.png'
import sales_8 from '../Assets/sales_8.png'

const tabs = [
    { id: 1, title: 'CRM Data Enrichment', icon: <FaDatabase /> },
    { id: 2, title: 'CRM Data Sync', icon: <FaSyncAlt /> },
    { id: 3, title: 'Bulk Export & Enrichment', icon: <FaFileExport /> },
    { id: 4, title: 'AI Productivity', icon: <FaRobot /> },
];

const cardsData = [
    {
        id: 1,
        tabId: 1,
        title: "It's hard to find the accurate contact data for every prospects.",
        subtitle: "Get Access to 700M+ Prospects.",
        cta: "Try LeadCRM Data Enrichment >",
        image: sales_1
    },
    {
        id: 2,
        tabId: 1,
        // title: 'Capture Every Lead. Every Time.',
        subtitle: 'Capture Every Lead. Every Time.',
        cta: "Try Our Advanced Waterfall Enrichment >",
        image: sales_2
    },
    {
        id: 3,
        tabId: 2,
        title: '40+ hours lost to copy-paste. Every. Single. Month..',
        subtitle: "The Solution? LeadCRM's Instant Data Sync.",
        cta: 'Try LeadCRM Data Sync >',
        image: sales_3
    },
    {
        id: 4,
        tabId: 2,
        subtitle: "Unlock instant CRM insights on every profile you visit.",
        cta: 'Try LeadCRM Data Overlay >',
        image: sales_4
    },
    {
        id: 5,
        tabId: 3,
        title: 'Your Sales Navigator Workflow is Broken.',
        subtitle: "Enrich & Export 250 Profiles in Just 60 Seconds.",
        cta: 'Try LeadCRM Bulk Export >',
        image: sales_5
    },
    {
        id: 6,
        tabId: 3,
        subtitle: "Export & enrich profiles to the CRM or G-Sheet",
        cta: 'Try LeadCRM Bulk Export > ',
        image: sales_6
    },
    {
        id: 7,
        tabId: 4,
        title: 'Your Most Valuable LinkedIn Activity is Also Your Biggest Time Sink.',
        subtitle: "Get the same high-impact engagement in 80% less time.",
        cta: 'Try LeadCRM AI Response >',
        image: sales_7
    },
    {
        id: 8,
        tabId: 4,
        subtitle: "Use Shortcuts to reply faster.",
        cta: 'Try LeadCRM Bulk Template > ',
        image: sales_8
    }

];

const Sales = () => {
    const [activeTab, setActiveTab] = useState(1);

    // Get the active tab's data
    const activeTabData = tabs.find(tab => tab.id === activeTab);

    // Filter cards to show only those belonging to the active tab
    // Filter cards to show only those belonging to the active tab
    const filteredCards = cardsData.filter(card => card.tabId === activeTab);
    console.log('filteredCardsfilteredCards', filteredCards);

    return (
        <div className="sales-container">
            <div style={{ display: "flex", flexDirection: "column", justifyContent: 'center', alignItems: "center" }}>
                <h3 style={{ fontSize: "28px", fontWeight: "650", lineHeight: '2' }} >Complete LinkedIn Sales Solutions</h3>
                <p>Everything you need for professional LinkedIn prospecting</p>
            </div>
            <div className="tab-bar">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                    >
                        <span className="tab-icon">{tab.icon}</span> {tab.title}
                    </button>
                ))}
            </div>

            <div className="cards-grid">
                {filteredCards.map((card, index) => (
                    <div key={index}>
                        {/* <div style={{ display: "flex",width:"100%" }}>
                            <h2 className="card-title">{card?.title}</h2>
                        </div> */}
                        <div className="card">

                            {/* {card.id === 1 && ( */}
                            <div className="card-content">
                                {card.subtitle && (
                                    <p className="card-title">{card.subtitle}</p>
                                )}
                                {card.cta && (
                                    <div className="card-subtitle">
                                        <span>{card.cta}</span>
                                    </div>
                                )}
                                <img src={card.image} />


                            </div>
                            {/* )} */}

                            {/* {card.id === 2 && (
                                <div className="card-content">
                                    <img src={card.image} />

                                </div>
                            )}
                            {card.id === 3 && (
                                <div className="card-content">
                                    <img src={card.image} />

                                </div>
                            )}
                            {card.id === 4 && (
                                <div className="card-content">
                                    <img src={card.image} />

                                </div>
                            )} */}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Sales;
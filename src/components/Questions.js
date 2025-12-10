import React, { useState } from "react";
import "./Questions.css";

const Questions = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const faqs = [
        {
            question: "What exactly does LeadCRM do?",
            answer:
                "LeadCRM is a browser extension that seamlessly connects your LinkedIn account (including Sales Navigator) to your CRM. It eliminates manual data entry by allowing you to instantly sync entire LinkedIn profiles—including contact information, experience, and skills—to your CRM in a single click."
        },
        {
            question: "Which CRMs do you integrate with?",
            answer: "We integrate with HubSpot, Salesforce, Pipedrive, Zoho, and more."
        },
        {
            question: "Can I integrate my CRM if it's not supported natively?",
            answer: "Yes, you can integrate any CRM with our system as long as it supports certain APIs. Reach out to support@leadcrm.io to learn more."
        },
        {
            question: "Can I control what information gets synced?",
            answer: "es, you have complete control. Our flexible field mapping allows you to precisely define which data from a LinkedIn profile goes into which specific field in your CRM. This ensures your data is perfectly organized according to your team’s workflow and prevents messy, inconsistent records. You can set it up once, and every sync will follow your rules automatically."
        },
        {
            question: "How is LeadCRM different from other tools?",
            answer: "LeadCRM stands out in three key ways:True Bi-Directional Sync: Unlike tools that only push data one way, we keep both LinkedIn and your CRM perfectly in sync.Waterfall Enrichment: We use an advanced process to find the most accurate and up-to-date contact information for your prospects.Complete Profile Sync: We capture the entire profile, not just bits and pieces, and give you full control over where that data lands in your CRM."
        },
        {
            question: "Is LeadCRM safe and GDPR compliant?",
            answer: "Absolutely. We take data security and privacy very seriously. LeadCRM is built with enterprise-grade security practices to ensure your data and your customers’ data are always protected. We are fully GDPR compliant, and our processes are designed to help you maintain compliance while conducting your sales activities."
        },
        {
            question: "What kind of support can I expect from LeadCRM?",
            answer: "We offer dedicated customer support to ensure you get the most out of LeadCRM. Our team is available via email and live chat to help you with everything from initial setup to optimizing your workflow. Pro-tier customers also receive a dedicated account manager for priority support. We’re committed to being responsive and helpful, so you’re never left without an answer."
        },

    ];

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="faq-container">
            <h1 className="faq-title">Frequently Asked Questions</h1>

            {faqs.map((item, index) => (
                <div key={index}>
                    {/* Question Row */}
                    <div className="faq-question" onClick={() => toggle(index)}>
                        {/* <span className="faq-number">{ }.</span> */}
                        <span>{index + 1+"."}  {item.question}</span>

                        <span className="faq-icon">
                            {openIndex === index ? "−" : "+"}
                        </span>
                    </div>

                    {/* Answer Section */}
                    {openIndex === index && (
                        <div className="faq-answer text-muted">
                            {item.answer}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
};

export default Questions;

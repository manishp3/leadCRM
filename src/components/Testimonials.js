import React from "react";
import "./Testimonials.css";
import Step1 from "../Assets/work_1.png";
import Step2 from "../Assets/work_2.png";
import Step3 from "../Assets/work_3.png";
import Step4 from "../Assets/work_4.png";

const Testimonials = () => {
  return (
    <div className="hw-container">
      <div className="hw-header">
        <h1 className="hw-title">How it Works</h1>
        <p className="hw-subtitle">
          From setup to success in <strong>4 simple steps</strong>
        </p>
      </div>

      <div className="hw-row">
        {/* Step 1 */}
        <div className="hw-card">
          <div className="hw-top">
            <div className="hw-number">1</div>
            <div className="hw-line"></div>
          </div>

          <div className="hw-body">
            <div className="hw-card-title">Install the Extension</div>
            <p className="hw-card-desc">
              Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and
              seamless.
            </p>
            <img src={Step1} alt="Step 1" className="hw-img" />
          </div>
        </div>

        {/* Step 2 */}
        <div className="hw-card">
          <div className="hw-top">
            <div className="hw-number">2</div>
            <div className="hw-line"></div>
          </div>

          <div className="hw-body">
            <div className="hw-card-title">Browse LinkedIn</div>
            <p className="hw-card-desc">
              Use LinkedIn normally, our extension auto-captures data instantly.
            </p>
            <img src={Step2} alt="Step 2" className="hw-img" />
          </div>
        </div>

        {/* Step 3 */}
        <div className="hw-card">
          <div className="hw-top">
            <div className="hw-number">3</div>
            <div className="hw-line"></div>
          </div>

          <div className="hw-body">
            <div className="hw-card-title">Get Enriched Data</div>
            <p className="hw-card-desc">
              Enrich profiles with verified emails, phones, and company data.
            </p>
            <img src={Step3} alt="Step 3" className="hw-img" />
          </div>
        </div>

        {/* Step 4 */}
        <div className="hw-card">
          <div className="hw-top">
            <div className="hw-number">4</div>
            <div className="hw-line"></div>
          </div>

          <div className="hw-body">
            <div className="hw-card-title">Sync to CRM Instantly</div>
            <p className="hw-card-desc">
              Prospect data syncs to your CRM with tracking and insights.
            </p>
            <img src={Step4} alt="Step 4" className="hw-img" />
          </div>
        </div>
      </div>

      <div className="btn-primary">
        Try LeadCRM Now →
      </div>
    </div>
  );
};

export default Testimonials;

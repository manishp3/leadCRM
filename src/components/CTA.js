import React from 'react';
import './CTA.css';

const CTA = () => {
  return (
    <section id="signup" className="cta">
      <div className="container">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform Your Business?</h2>
          <p className="cta-description">
            Join thousands of businesses using LeadCRM to manage their customer relationships. 
            Start your free 14-day trial today. No credit card required. Cancel anytime.
          </p>
          <div className="cta-buttons">
            <a href="#signup" className="btn-cta-primary">Start Free Trial</a>
            <a href="#contact" className="btn-cta-secondary">Contact Sales</a>
          </div>
          <div className="cta-features">
            <div className="cta-feature-item">
              <svg className="check-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>14-day free trial</span>
            </div>
            <div className="cta-feature-item">
              <svg className="check-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>No credit card required</span>
            </div>
            <div className="cta-feature-item">
              <svg className="check-icon" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M16.6667 5L7.50004 14.1667L3.33337 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </div>
      <div className="cta-background"></div>
    </section>
  );
};

export default CTA;

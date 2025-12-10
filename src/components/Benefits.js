import React from 'react';
import './Benefits.css';

const Benefits = () => {
  const benefits = [
    {
      title: 'Increase Sales Revenue',
      description: 'Boost your sales by up to 30% with better lead management, automated follow-ups, and intelligent pipeline tracking that ensures no opportunity is missed.',
      stat: '+30%'
    },
    {
      title: 'Save Time & Resources',
      description: 'Reduce administrative tasks by 50% with automated workflows, smart integrations, and streamlined processes that let your team focus on what matters most.',
      stat: '50%'
    },
    {
      title: 'Improve Customer Satisfaction',
      description: 'Deliver exceptional customer experiences with organized data, timely responses, personalized interactions, and proactive support that keeps customers happy.',
      stat: '98%'
    }
  ];

  return (
    <section id="benefits" className="benefits">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Why Businesses Choose LeadCRM</h2>
          <p className="section-description">
            Join thousands of companies worldwide that trust LeadCRM to manage their customer relationships 
            and drive sustainable business growth.
          </p>
        </div>
        <div className="benefits-grid">
          {benefits.map((benefit, index) => (
            <div key={index} className="benefit-card">
              <div className="benefit-stat">{benefit.stat}</div>
              <h3 className="benefit-title">{benefit.title}</h3>
              <p className="benefit-description">{benefit.description}</p>
            </div>
          ))}
        </div>
        <div className="testimonials">
          <div className="testimonial-card">
            <div className="testimonial-content">
              <svg className="quote-icon" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 20C10 15 12 10 18 10C20 10 22 12 22 14C22 16 20 18 18 18C16 18 14 16 14 14H10C10 18 12 22 16 24V28H10V20Z" fill="#2563eb" fillOpacity="0.1"/>
                <path d="M30 20C30 15 32 10 38 10C40 10 42 12 42 14C42 16 40 18 38 18C36 18 34 16 34 14H30C30 18 32 22 36 24V28H30V20Z" fill="#2563eb" fillOpacity="0.1"/>
              </svg>
              <p className="testimonial-text">
                "LeadCRM has completely transformed how we manage our customer relationships. 
                The automation features alone have saved us countless hours every week, and our sales team 
                has seen a significant increase in productivity. It's the best investment we've made for our business."
              </p>
              <div className="testimonial-author">
                <div className="author-avatar">JD</div>
                <div className="author-info">
                  <div className="author-name">John Doe</div>
                  <div className="author-role">CEO, TechStart Inc.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Benefits;

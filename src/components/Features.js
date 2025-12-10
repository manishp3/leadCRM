import React from 'react';
import './Features.css';

const Features = () => {
  const features = [
    {
      icon: '📊',
      title: 'Advanced Analytics & Reporting',
      description: 'Get real-time insights into your sales pipeline with comprehensive analytics, custom reports, and data visualization tools that help you make informed business decisions.'
    },
    {
      icon: '🤝',
      title: 'Team Collaboration',
      description: 'Work seamlessly with your team using integrated communication tools, shared calendars, task management, and real-time collaboration features.'
    },
    {
      icon: '📱',
      title: 'Mobile & Desktop Access',
      description: 'Access your CRM from anywhere with our fully responsive web application and native mobile apps for iOS and Android devices.'
    },
    {
      icon: '🔒',
      title: 'Enterprise Security',
      description: 'Bank-level security with GDPR compliance, regular security audits, data encryption, and role-based access controls to keep your data safe.'
    },
    {
      icon: '⚡',
      title: 'Workflow Automation',
      description: 'Automate repetitive tasks, email sequences, lead scoring, and follow-up reminders to save time and increase your team\'s productivity.'
    },
    {
      icon: '🔌',
      title: 'Third-Party Integrations',
      description: 'Connect with your favorite tools including Gmail, Outlook, Slack, Zapier, and hundreds of other applications through our extensive integration library.'
    }
  ];

  return (
    <section id="features" className="features">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Everything You Need to Manage Your Business</h2>
          <p className="section-description">
            Powerful features designed to help you streamline operations, improve customer relationships, 
            and drive sustainable growth for your business.
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;

import React from 'react';
import "./PrivacyPolicy.css"; // New CSS file

const PrivacyPolicy = () => {
  return (
    <div className="cg-pp-page">
      <div className="cg-pp-header">
        <div className="cg-pp-banner">
          <h1>Privacy Policy</h1>
          {/* <p>Effective Date: May 3, 2025</p> */}
        </div>
      </div>
      <div className="cg-pp-content">
        <div className="cg-pp-section">
          <h2>1. Information We Collect</h2>
          <p>
            We collect personal information including your name, email, and resume details when you use Career Gennie.
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>
            Your data is used to provide services, personalize your experience, improve our features, and send career-related communications.
          </p>

          <h2>3. Data Sharing</h2>
          <p>
            We may share data with service providers for analytics, storage, and communications, always under secure agreements.
          </p>

          <h2>4. Your Rights</h2>
          <p>
            You can access, correct, or delete your information anytime. Contact us for privacy-related requests.
          </p>

          <h2>5. Security Measures</h2>
          <p>
            We implement technical and organizational measures to protect your data from unauthorized access or breaches.
          </p>

          <h2>6. Cookies</h2>
          <p>
            Our site uses cookies and tracking technologies to enhance your browsing experience and gather usage data.
          </p>

          <h2>7. Policy Updates</h2>
          <p>
            We may update this Privacy Policy. Continued use of the site after changes implies your acceptance of the revised policy.
          </p>

          <h2>8. Contact Us</h2>
          <p>
            For questions, email us at <a href="mailto:support@careergennie.com">support@careergennie.com</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

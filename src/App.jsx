import React from 'react';

export function App  () {
  return (
    <div className="privacy-policy">
      <div className="container">
        <h1>Privacy Policy for Hosta</h1>
        <p><strong>Effective Date:</strong> September 3, 2025</p>

        <p>
          Hosta, developed by <strong>Zorrow Tech IT Solutions</strong>, is committed to protecting your privacy. 
          This Privacy Policy explains how we collect, use, and safeguard your personal information when using our application.
        </p>

        <h2>Information We Collect</h2>
        <ul>
          <li><strong>Location Data:</strong> Used to show nearby doctors, hospitals, specialties, and ambulances.</li>
          <li><strong>Personal Information:</strong> Phone number and blood group (optional).</li>
          <li><strong>Healthcare Information:</strong> Doctor names, specialties, working hours (for reference only).</li>
        </ul>

        <h2>How We Use Your Information</h2>
        <ul>
          <li>Provide healthcare directory and nearby services.</li>
          <li>Help users locate nearby donors based on blood group.</li>
          <li>Show ambulance availability and locations.</li>
          <li>Communicate for support or updates.</li>
        </ul>

        <h2>Data Sharing & Disclosure</h2>
        <ul>
          <li>We never sell or rent your personal data.</li>
          <li>Shared only with nearby users (if visibility enabled).</li>
          <li>We use Twilio for OTP login; phone numbers processed temporarily only.</li>
          <li>Shared with authorities when legally required.</li>
          <li>Shared with trusted service providers under confidentiality agreements.</li>
        </ul>

        <h2>Data Security</h2>
        <p>
          We use industry-standard security technologies. However, no system is 100% secure, and we cannot guarantee absolute safety.
        </p>

        <h2>Your Privacy Choices</h2>
        <ul>
          <li>You may disable location permissions anytime (some features may not work).</li>
          <li>
            <strong>Data Deletion:</strong> Email{' '}
            <a href="mailto:zorrowtech@gmail.com">zorrowtech@gmail.com</a> to request deletion.  
            Your data will be permanently removed within 30 days.
          </li>
        </ul>

        <h2>Children's Privacy</h2>
        <p>
          Hosta is not intended for children under 13. We do not knowingly collect information from children.
        </p>

        <h2>Disclaimer</h2>
        <p>
          Hosta provides healthcare directory information only.  
          It is not a substitute for professional medical advice, diagnosis, or treatment.
        </p>

        <h2>Changes to This Policy</h2>
        <p>
          This policy may be updated occasionally. The "Effective Date" will be revised upon changes.
        </p>

        <h2>Contact Us</h2>
        <p>
          <strong>Zorrow Tech IT Solutions</strong><br />
          Email: <a href="mailto:zorrowtech@gmail.com">zorrowtech@gmail.com</a><br />
          Phone: +91-9400517720
        </p>
      </div>
    </div>
  );
};

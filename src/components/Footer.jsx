import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>About JobPortal</h3>
          <p>Connecting talented professionals with great companies. Find your dream job or hire the best talent.</p>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">📘</a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">🐦</a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">🔗</a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">📷</a>
          </div>
        </div>

        <div className="footer-section">
          <h3>For Job Seekers</h3>
          <ul>
            <li><Link to="/jobs">Browse Jobs</Link></li>
            <li><Link to="/job-alerts">Job Alerts</Link></li>
            <li><Link to="/resume-builder">Resume Builder</Link></li>
            <li><Link to="/career-advice">Career Advice</Link></li>
            <li><Link to="/salary-calculator">Salary Calculator</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>For Employers</h3>
          <ul>
            <li><Link to="/post-job">Post a Job</Link></li>
            <li><Link to="/company-profile">Company Profile</Link></li>
            <li><Link to="/applicants">Browse Candidates</Link></li>
            <li><Link to="/pricing">Pricing Plans</Link></li>
            <li><Link to="/resources">Resources</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Support</h3>
          <ul>
            <li><Link to="/help">Help Center</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
            <li><Link to="/privacy">Privacy Policy</Link></li>
            <li><Link to="/terms">Terms of Service</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
          </ul>
        </div>

        <div className="footer-section">
          <h3>Newsletter</h3>
          <p>Get latest job updates and career tips</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p>&copy; {currentYear} JobPortal. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <Link to="/sitemap">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
import React from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

const Layout = ({ children }) => {
  const location = useLocation();
  
  // Define route patterns where footer should be hidden
  const hideFooterPatterns = [
    '/users',
    '/admin-dashboard',
    '/companies',
    '/categories',
    '/admin-settings',
    '/analytics',
    '/reports',
    '/job-seeker-dashboard',
    '/my-applications',
    '/saved-jobs',
    '/resume-builder',
    '/job-alerts',
    '/company-profile',
    '/messages',
    '/settings',
    '/company-dashboard',
    '/post-job',
    /^\/jobs\/.+$/,  // Regex pattern for /jobs/:id
  ];
  
  const shouldHideFooter = () => {
    return hideFooterPatterns.some(pattern => {
      // If pattern is a string, check exact match
      if (typeof pattern === 'string') {
        return location.pathname === pattern;
      }
      // If pattern is a regex, test against pathname
      if (pattern instanceof RegExp) {
        return pattern.test(location.pathname);
      }
      return false;
    });
  };
  
  return (
    <div className="layout">
      <Navbar />
      <main className="layout-main">
        {children}
      </main>
      {!shouldHideFooter() && <Footer />}
    </div>
  );
};

export default Layout;
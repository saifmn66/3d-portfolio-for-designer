import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import BackgroundScene from './3d/BackgroundScene';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans selection:bg-primary selection:text-white relative overflow-hidden">
      <BackgroundScene />
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;

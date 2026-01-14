import React, { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { motion, AnimatePresence } from 'framer-motion';
import Avatar from './3d/Avatar';

const WebGuide = () => {
  const [message, setMessage] = useState("Welcome! I'm your guide.");
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'services', 'gallery', 'contact'];
      let currentSection = 'hero';

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSection = section;
            break;
          }
        }
      }

      switch (currentSection) {
        case 'hero':
          setMessage("Hi! Scroll down to explore.");
          break;
        case 'about':
          setMessage("Here's a bit about me.");
          break;
        case 'services':
          setMessage("I can help you with these.");
          break;
        case 'gallery':
          setMessage("Check out my latest work!");
          break;
        case 'contact':
          setMessage("Let's build something together!");
          break;
        default:
          setMessage("Welcome!");
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={message}
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.8 }}
          className="bg-white px-4 py-2 rounded-2xl shadow-lg mb-2 mr-4 text-sm font-medium text-gray-700 border border-pink-100 relative"
        >
          {message}
          <div className="absolute -bottom-1 right-6 w-3 h-3 bg-white transform rotate-45 border-r border-b border-pink-100"></div>
        </motion.div>
      </AnimatePresence>

      <div className="w-32 h-32 relative pointer-events-auto">
        <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
          <Avatar />
        </Canvas>
      </div>
    </div>
  );
};

export default WebGuide;

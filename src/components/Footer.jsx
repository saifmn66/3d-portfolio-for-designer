import React from 'react';
import { Instagram, Dribbble, Linkedin, Mail, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-2 text-3xl font-bold text-primary mb-6">
            <Heart className="fill-primary" />
            <span>Maryem</span>
          </div>
          
          <p className="text-gray-500 max-w-md mb-8">
            Creating beautiful, functional, and user-friendly digital experiences with a touch of magic.
          </p>

          <div className="flex gap-6 mb-12">
            {[
              { icon: Instagram, href: '#' },
              { icon: Dribbble, href: '#' },
              { icon: Linkedin, href: '#' },
              { icon: Mail, href: 'mailto:hello@maryem.design' },
            ].map((social, index) => (
              <a
                key={index}
                href={social.href}
                className="w-12 h-12 flex items-center justify-center rounded-full bg-pink-50 text-primary hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1 shadow-sm"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>

          <div className="w-full h-px bg-gradient-to-r from-transparent via-pink-200 to-transparent mb-8" />

          <p className="text-gray-400 text-sm flex items-center gap-1">
            Made with <Heart size={14} className="fill-pink-300 text-pink-300" /> by Maryem Hamdi © {new Date().getFullYear()}
          </p>
        </div>
      </div>
      
      {/* Decorative background elements */}
      <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-pink-50 to-transparent -z-10" />
    </footer>
  );
};

export default Footer;

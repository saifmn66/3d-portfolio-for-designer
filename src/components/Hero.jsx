import React from 'react';
import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star, Zap } from 'lucide-react';
import Avatar from './3d/Avatar';
import TextReveal from './TextReveal';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen relative overflow-hidden bg-gradient-to-b from-pink-50 to-white pt-20">
      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
      <div className="absolute top-40 right-10 w-64 h-64 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
      <div className="absolute -bottom-8 left-20 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

      <div className="container mx-auto px-6 h-full flex flex-col md:flex-row items-center justify-between relative z-10">
        {/* Text Content */}
        <div className="w-full md:w-1/2 pt-10 md:pt-0">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm mb-6 text-primary font-medium">
              <Sparkles size={16} />
              <span>Available for freelance work</span>
            </div>
            


            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 leading-tight mb-6">
              <TextReveal text="Hi, I'm" className="inline-block mr-4" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">Maryem</span>
              <br />
              <TextReveal text="UI/UX Designer" delay={0.5} />
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 max-w-lg leading-relaxed">
              I craft beautiful, user-centric digital experiences that blend aesthetics with functionality. Let's bring your vision to life with a touch of magic.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a
                href="#contact"
                className="px-8 py-4 bg-primary text-white rounded-2xl font-bold text-lg hover:bg-primary/90 transition-transform hover:scale-105 shadow-lg shadow-primary/30 flex items-center gap-2"
              >
                Let's Talk <ArrowRight size={20} />
              </a>
              <a
                href="#gallery"
                className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-2xl font-bold text-lg hover:bg-gray-50 transition-all hover:border-primary/30 flex items-center gap-2"
              >
                View Portfolio
              </a>
            </div>
          </motion.div>

          {/* Stats or additional info could go here */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-12 flex gap-8"
          >
            <div>
              <h3 className="text-2xl font-bold text-gray-900">4+</h3>
              <p className="text-gray-500">Years Exp.</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">50+</h3>
              <p className="text-gray-500">Projects</p>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">20+</h3>
              <p className="text-gray-500">Clients</p>
            </div>
          </motion.div>
        </div>

        {/* 3D Character / Canvas */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 h-[500px] md:h-[700px] relative"
        >
          <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
            <Avatar />
          </Canvas>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;

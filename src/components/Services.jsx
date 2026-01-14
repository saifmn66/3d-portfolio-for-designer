import React from 'react';
import { motion } from 'framer-motion';
import { PenTool, Layout, Smartphone, Megaphone, ArrowRight } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import TiltCard from './TiltCard';

const Services = () => {
  const services = [
    {
      icon: PenTool,
      title: 'Logo Design',
      description: 'Crafting unique and memorable logos that capture the essence of your brand identity.',
      color: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-50 to-rose-50',
      delay: 0.1,
    },
    {
      icon: Layout,
      title: 'UI/UX Design',
      description: 'Designing intuitive and beautiful user interfaces for web and mobile applications.',
      color: 'from-purple-500 to-indigo-500',
      bgGradient: 'from-purple-50 to-indigo-50',
      delay: 0.2,
    },
    {
      icon: Smartphone,
      title: 'App Design',
      description: 'Creating seamless mobile experiences that keep users engaged and delighted.',
      color: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50',
      delay: 0.3,
    },
    {
      icon: Megaphone,
      title: 'Branding & Ads',
      description: 'Developing cohesive brand visual systems and eye-catching marketing materials.',
      color: 'from-orange-500 to-yellow-500',
      bgGradient: 'from-orange-50 to-yellow-50',
      delay: 0.4,
    },
  ];

  return (
    <div className="container mx-auto px-6 relative z-10">
      {/* Modern gradient mesh background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,125,195,0.08),transparent_50%),radial-gradient(circle_at_80%_20%,rgba(200,162,255,0.08),transparent_50%)]" />
      
      {/* Floating animated icons */}
      <motion.div
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 15, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-10 right-20 opacity-10"
      >
        <PenTool size={80} className="text-primary" />
      </motion.div>
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -15, 0]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-10 left-20 opacity-10"
      >
        <Layout size={80} className="text-accent" />
      </motion.div>

      <div className="text-center max-w-3xl mx-auto mb-20 relative z-10">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-block px-6 py-2 bg-gradient-to-r from-primary/10 to-accent/10 backdrop-blur-xl rounded-full text-primary font-bold tracking-wider uppercase text-sm mb-4 border border-primary/20"
        >
          What I Do
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-5xl md:text-6xl font-black text-gray-900 mt-2 mb-6 leading-tight"
        >
          My <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">Services</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-gray-600 text-lg leading-relaxed"
        >
          I offer a wide range of design services to help you build a <span className="font-semibold text-primary">strong</span> and <span className="font-semibold text-accent">impactful</span> digital presence.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {services.map((service, index) => (
          <TiltCard key={index} className="h-full">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.5 }}
              className="relative h-full group"
            >
              {/* Animated gradient border */}
              <motion.div
                animate={{ 
                  rotate: 360
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                className={`absolute inset-0 bg-gradient-to-r ${service.color} rounded-3xl opacity-0 group-hover:opacity-100 blur-xl transition-opacity`}
              />
              
              {/* Card content */}
              <div className="relative bg-white/80 backdrop-blur-2xl p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-white/50 h-full flex flex-col overflow-hidden">
                {/* Shimmer effect on hover */}
                <motion.div
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                />
                
                {/* Icon with 3D effect */}
                <motion.div 
                  whileHover={{ scale: 1.1, rotateY: 15 }}
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 shadow-xl relative z-10`}
                >
                  <service.icon size={32} className="text-white" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.bgGradient} rounded-2xl blur-xl opacity-50`} />
                </motion.div>
                
                <h3 className="text-2xl font-black text-gray-900 mb-3 relative z-10">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed text-sm flex-grow relative z-10">
                  {service.description}
                </p>
                
                <motion.a 
                  href="#contact" 
                  whileHover={{ x: 5 }}
                  className={`inline-flex items-center text-sm font-bold bg-gradient-to-r ${service.color} bg-clip-text text-transparent group-hover:gap-2 transition-all mt-auto relative z-10`}
                >
                  Learn more 
                  <ArrowRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" style={{ color: 'currentColor' }} />
                </motion.a>
              </div>
            </motion.div>
          </TiltCard>
        ))}
      </div>

      {/* Bottom decorative element */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="mt-16 text-center relative z-10"
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white rounded-2xl font-bold shadow-2xl shadow-primary/40 cursor-pointer"
        >
          <span>Ready to start your project?</span>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight size={20} />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Services, "services");

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import ContactScene from './3d/ContactScene';
import SectionWrapper from './SectionWrapper';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    console.log('Form submitted:', formState);
    alert('Thanks for your message! I will get back to you soon.');
    setFormState({ name: '', email: '', message: '' });
  };

  const handleChange = (e) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    });
  };

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'hello@maryem.design', color: 'from-pink-500 to-rose-500', bg: 'from-pink-100 to-rose-100' },
    { icon: Phone, label: 'Phone', value: '+1 (555) 123-4567', color: 'from-purple-500 to-indigo-500', bg: 'from-purple-100 to-indigo-100' },
    { icon: MapPin, label: 'Location', value: 'New York, NY', color: 'from-blue-500 to-cyan-500', bg: 'from-blue-100 to-cyan-100' },
  ];

  return (
    <>
      <ContactScene />
      
      {/* Modern gradient mesh background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(255,125,195,0.1),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(200,162,255,0.1),transparent_50%)]" />
      
      {/* Floating geometric shapes */}
      <motion.div
        animate={{ 
          y: [0, -25, 0],
          rotate: [0, 12, 0]
        }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-20 h-20 border-4 border-primary/20 rounded-2xl"
      />
      <motion.div
        animate={{ 
          y: [0, 25, 0],
          scale: [1, 1.15, 1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 left-10 w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-primary/10 to-accent/10 backdrop-blur-xl rounded-full text-primary font-bold tracking-wider uppercase text-sm mb-6 border border-primary/20"
          >
            <Sparkles size={16} />
            <span>Get In Touch</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-6xl font-black text-gray-900 mb-6 leading-tight"
          >
            Let's Work <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">Together</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg leading-relaxed"
          >
            Have a project in mind? I'd love to hear about it. Send me a message and let's create something <span className="font-semibold text-primary">amazing</span>.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 max-w-6xl mx-auto">
          {/* Enhanced Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-1/3 space-y-6"
          >
            {contactInfo.map((info, idx) => (
              <motion.div
                key={info.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group"
              >
                {/* Glow effect */}
                <div className={`absolute inset-0 bg-gradient-to-br ${info.bg} rounded-3xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity`} />
                
                <div className="relative bg-white/80 backdrop-blur-2xl p-8 rounded-3xl border border-white/50 shadow-lg">
                  <div className="flex items-start gap-4">
                    <motion.div 
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      className={`p-4 bg-gradient-to-br ${info.color} text-white rounded-2xl shadow-xl`}
                    >
                      <info.icon size={28} />
                    </motion.div>
                    <div>
                      <h4 className="font-black text-gray-900 text-lg mb-1">{info.label}</h4>
                      <p className="text-gray-600 font-medium">{info.value}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Enhanced Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="w-full lg:w-2/3"
          >
            <div className="relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <form onSubmit={handleSubmit} className="relative bg-white/80 backdrop-blur-2xl p-10 md:p-12 rounded-[3rem] border border-white/50 shadow-2xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-3">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formState.name}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-gray-50/80 backdrop-blur-xl border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all font-medium"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-bold text-gray-700 mb-3">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formState.email}
                      onChange={handleChange}
                      required
                      className="w-full px-6 py-4 bg-gray-50/80 backdrop-blur-xl border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all font-medium"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <label htmlFor="message" className="block text-sm font-bold text-gray-700 mb-3">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formState.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-6 py-4 bg-gray-50/80 backdrop-blur-xl border-2 border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all resize-none font-medium"
                    placeholder="Tell me about your project..."
                  ></textarea>
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative w-full md:w-auto px-12 py-5 bg-gradient-to-r from-primary to-accent text-white rounded-2xl font-black text-lg shadow-2xl shadow-primary/40 flex items-center justify-center gap-3 overflow-hidden"
                >
                  {/* Animated background on hover */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                  
                  <span className="relative z-10">Send Message</span>
                  <motion.div
                    animate={{ x: [0, 5, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="relative z-10"
                  >
                    <Send size={22} />
                  </motion.div>
                </motion.button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");

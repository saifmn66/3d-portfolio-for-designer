import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, CheckCircle, Code, Palette, Zap } from 'lucide-react';
import SectionWrapper from './SectionWrapper';

const About = () => {
  const stats = [
    { icon: Award, value: '4+', label: 'Years Experience', color: 'from-purple-500 to-pink-500', bg: 'bg-gradient-to-br from-purple-100 to-pink-100' },
    { icon: CheckCircle, value: '50+', label: 'Completed Projects', color: 'from-pink-500 to-orange-500', bg: 'bg-gradient-to-br from-pink-100 to-orange-100' },
    { icon: Users, value: '20+', label: 'Happy Clients', color: 'from-blue-500 to-purple-500', bg: 'bg-gradient-to-br from-blue-100 to-purple-100' },
  ];

  const skills = [
    { name: 'UI/UX Design', level: 95, color: 'from-primary to-accent', icon: Palette },
    { name: 'Prototyping', level: 90, color: 'from-purple-500 to-pink-500', icon: Code },
    { name: 'Visual Design', level: 92, color: 'from-pink-500 to-orange-500', icon: Zap },
  ];

  return (
    <div className="container mx-auto px-6 relative">
      {/* Modern gradient mesh background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,125,195,0.1),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(200,162,255,0.1),transparent_40%)]" />
      
      {/* Floating geometric shapes */}
      <motion.div
        animate={{ 
          y: [0, -30, 0],
          rotate: [0, 10, 0]
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 right-10 w-24 h-24 border-4 border-primary/20 rounded-3xl"
      />
      <motion.div
        animate={{ 
          y: [0, 20, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-20 left-10 w-16 h-16 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full"
      />

      <div className="flex flex-col md:flex-row items-center gap-16 relative z-10">
        {/* Enhanced Profile Card */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <div className="relative group">
            {/* Glow effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-accent/30 rounded-[3rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Main card with glassmorphism */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="bg-white/60 backdrop-blur-2xl rounded-[3rem] p-10 md:p-14 relative z-10 border border-white/50 shadow-2xl"
            >
              <div className="flex flex-col items-center text-center">
                {/* Profile image with animated border */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-40 h-40 rounded-full bg-gradient-to-tr from-primary via-accent to-secondary p-1 shadow-2xl mb-8"
                >
                  <div className="w-full h-full rounded-full bg-white p-2">
                    <div className="w-full h-full rounded-full bg-gradient-to-br from-pink-200 via-purple-200 to-orange-200 flex items-center justify-center text-5xl">
                      👩‍🎨
                    </div>
                  </div>
                </motion.div>
                
                <motion.h3 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="text-4xl font-black text-gray-900 mb-2"
                >
                  Maryem Hamdi
                </motion.h3>
                <p className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-bold text-lg mb-6">
                  UI/UX & Graphic Designer
                </p>
                <p className="text-gray-600 leading-relaxed mb-8 text-base">
                  I'm a passionate designer dedicated to creating <span className="font-semibold text-primary">intuitive</span> and visually stunning digital experiences. With a keen eye for detail and a love for soft, aesthetic visuals, I help brands tell their stories through design.
                </p>
                
                {/* Animated divider */}
                <motion.div 
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  className="w-full h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent mb-8"
                />
                
                {/* Tool badges with animation */}
                <div className="flex flex-wrap gap-3 justify-center">
                  {['Figma', 'Adobe XD', 'Illustrator', 'Photoshop'].map((tool, idx) => (
                    <motion.span
                      key={tool}
                      initial={{ opacity: 0, scale: 0 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      whileHover={{ scale: 1.1, y: -2 }}
                      className="px-5 py-2.5 bg-white/80 backdrop-blur-xl rounded-full text-sm font-bold text-gray-700 shadow-lg border border-gray-200/50"
                    >
                      {tool}
                    </motion.span>
                  ))}
                </div>
              </div>
            </motion.div>
            
            {/* Floating animated emojis */}
            <motion.div 
              animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-8 -right-8 bg-white/90 backdrop-blur-xl p-5 rounded-3xl shadow-2xl text-4xl border border-white/50"
            >
              🎨
            </motion.div>
            <motion.div 
              animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 5, delay: 1 }}
              className="absolute -bottom-8 -left-8 bg-white/90 backdrop-blur-xl p-5 rounded-3xl shadow-2xl text-4xl border border-white/50"
            >
              ✨
            </motion.div>
          </div>
        </motion.div>

        {/* Skills & Stats Side */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-black text-gray-900 mb-4 leading-tight"
          >
            Turning ideas into <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">visual masterpieces</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 mb-12 text-lg leading-relaxed"
          >
            My journey in design has been driven by a curiosity to understand users and a desire to create interfaces that are not just functional, but <span className="font-semibold text-accent">delightful</span>.
          </motion.p>

          {/* Animated skill bars */}
          <div className="mb-12 space-y-6">
            {skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <skill.icon className="w-5 h-5 text-primary" />
                    <span className="font-bold text-gray-800">{skill.name}</span>
                  </div>
                  <span className="text-sm font-bold text-gray-500">{skill.level}%</span>
                </div>
                <div className="h-3 bg-gray-100 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: idx * 0.1 + 0.3, ease: "easeOut" }}
                    className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative overflow-hidden`}
                  >
                    <motion.div
                      animate={{ x: ['0%', '100%'] }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
                    />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Enhanced stats grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -8, scale: 1.05 }}
                className="relative group"
              >
                {/* Glow effect on hover */}
                <div className={`absolute inset-0 ${stat.bg} rounded-2xl blur-xl opacity-0 group-hover:opacity-70 transition-opacity`} />
                
                <div className="relative bg-white/80 backdrop-blur-xl p-6 rounded-2xl border border-white/50 shadow-lg">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mb-4 shadow-lg`}>
                    <stat.icon size={24} className="text-white" />
                  </div>
                  <h4 className={`text-3xl font-black bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                    {stat.value}
                  </h4>
                  <p className="text-sm text-gray-600 font-medium">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default SectionWrapper(About, "about");

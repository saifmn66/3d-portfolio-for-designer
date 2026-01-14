import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence, useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { X, ZoomIn, ArrowRight } from 'lucide-react';
import SectionWrapper from './SectionWrapper';
import TiltCard from './TiltCard';
import TextReveal from './TextReveal';

// Horizontal Scroll Component
const HorizontalScrollGallery = ({ mainImage, images, color, containerRef }) => {
  const targetRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  const { scrollYProgress } = useScroll({
    target: targetRef,
    container: containerRef,
    offset: ["start start", "end end"]
  });

  // Combine main image and gallery images for indexing
  const allImages = [
    { ...mainImage, isMain: true },
    ...(images || [])
  ];

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const total = allImages.length;
    const index = Math.min(Math.floor(latest * total), total - 1);
    setActiveIndex(index);
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768); // Adjust breakpoint as needed
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Set initial value

    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const x = useTransform(
    scrollYProgress,
    [0, 0.15, 0.85, 1],
    isMobile ? ["0%", "0%", "-85%", "-165%"] : ["0%", "0%", "-85%", "-95%"]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  const activeItem = allImages[activeIndex] || allImages[0];

  return (
    <section ref={targetRef} className="relative h-[500vh] bg-gray-50">
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">
        
        {/* Fixed Text Section - Top Aligned */}
        <div className="absolute top-0 left-0 w-full p-8 md:p-16 z-20 pointer-events-none">
           <div className="max-w-3xl">
             <AnimatePresence mode="wait">
               <motion.div
                 key={activeIndex}
                 initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
                 animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                 exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
                 transition={{ duration: 0.5, ease: "circOut" }}
               >
                 <h4 className="text-4xl md:text-6xl font-bold text-gray-900 mb-2 leading-tight drop-shadow-sm">
                   {activeItem.title || "Project Gallery"}
                 </h4>
                 <p className="text-gray-600 text-xl md:text-2xl font-light leading-relaxed max-w-2xl drop-shadow-sm bg-white/30 backdrop-blur-md rounded-xl p-2 inline-block">
                   {activeItem.description || "Scroll to explore the details."}
                 </p>
               </motion.div>
             </AnimatePresence>
             
             {/* Progress Bar */}
             <div className="mt-6 flex gap-2">
               {allImages.map((_, idx) => (
                 <motion.div 
                   key={idx} 
                   initial={false}
                   animate={{ 
                     width: idx === activeIndex ? 40 : 10,
                     backgroundColor: idx === activeIndex ? "#000" : "#d1d5db"
                   }}
                   className="h-1.5 rounded-full"
                 />
               ))}
             </div>
           </div>
        </div>

        {/* Scrolling Images Track */}
        <motion.div style={{ x, opacity }} className="flex gap-12 pl-[5vw] items-center h-full pt-32">
          {/* Main Image Card */}
          <motion.div 
            whileHover={{ scale: 1.02, rotate: -1 }}
            className={`flex-shrink-0 w-[80vw] md:w-[60vw] h-[50vh] md:h-[60vh] rounded-[3rem] ${color} shadow-2xl origin-center flex items-center justify-center relative overflow-hidden`} 
          >
             <div className="absolute inset-0 bg-black/10" />
             <span className="text-white/50 text-9xl font-bold mix-blend-overlay">01</span>
          </motion.div>
          
          {/* Additional Images */}
          {images?.map((img, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ scale: 1.02, rotate: idx % 2 === 0 ? 1 : -1 }}
              className={`flex-shrink-0 w-[80vw] md:w-[60vw] h-[50vh] md:h-[60vh] rounded-[3rem] ${img.color} shadow-2xl origin-center flex items-center justify-center relative overflow-hidden`}
            >
               <div className="absolute inset-0 bg-black/10" />
               <span className="text-white/50 text-9xl font-bold mix-blend-overlay">{String(idx + 2).padStart(2, '0')}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const Gallery = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);
  const modalRef = useRef(null);

  // ... (keep existing categories and items) ...

  const categories = ['All', 'Logos', 'UI Kits', 'Flyers', 'Illustrations'];

  // Enhanced mock data
  const items = [
    { 
      id: 1, 
      category: 'UI Kits', 
      title: 'E-commerce App', 
      color: 'bg-pink-200', 
      textColor: 'text-pink-600',
      size: 'h-64',
      description: 'A complete e-commerce mobile application kit designed for fashion retailers. Features include a seamless checkout process, AI-powered recommendations, and a social shopping feed.',
      galleryImages: [
        { color: 'bg-pink-100', title: 'User Profile', description: 'Clean and intuitive profile management interface allowing users to track orders and manage preferences.' },
        { color: 'bg-pink-300', title: 'Checkout Flow', description: 'Streamlined 3-step checkout process designed to minimize cart abandonment and increase conversion.' },
        { color: 'bg-pink-50', title: 'Product Details', description: 'Rich media display for products with zoom capabilities and detailed specification sections.' }
      ]
    },
    { 
      id: 2, 
      category: 'Logos', 
      title: 'Modern Brand', 
      color: 'bg-purple-200', 
      textColor: 'text-purple-600',
      size: 'h-96',
      description: 'Rebranding project for a tech startup focusing on AI solutions. The logo represents connectivity and intelligence through abstract geometric shapes.',
      galleryImages: [
        { color: 'bg-purple-100', title: 'Logo Construction', description: 'Grid system used to construct the geometric logo mark, ensuring perfect balance and scalability.' },
        { color: 'bg-purple-300', title: 'Brand Pattern', description: 'A dynamic pattern system derived from the logo shapes, used across marketing materials.' },
        { color: 'bg-purple-50', title: 'Stationery', description: 'Application of the new identity on business cards, letterheads, and other corporate stationery.' }
      ]
    },
    { 
      id: 3, 
      category: 'Flyers', 
      title: 'Event Poster', 
      color: 'bg-blue-200', 
      textColor: 'text-blue-600',
      size: 'h-72',
      description: 'Promotional material for an electronic music festival. Used bold typography and vibrant colors to capture the energy of the event.',
      galleryImages: [
        { color: 'bg-blue-100', title: 'Typography', description: 'Custom modified typeface to create a sense of movement and rhythm.' },
        { color: 'bg-blue-300', title: 'Color Palette', description: 'Neon-inspired color scheme that glows against dark backgrounds, perfect for nightlife venues.' },
        { color: 'bg-blue-50', title: 'Social Assets', description: 'Adapted designs for Instagram stories and posts to drive online engagement.' }
      ]
    },
    { 
      id: 4, 
      category: 'Illustrations', 
      title: 'Character Design', 
      color: 'bg-yellow-200', 
      textColor: 'text-yellow-600',
      size: 'h-80',
      description: 'A series of whimsical characters designed for a children\'s book. Each character has a unique personality expressed through shape and color.',
      galleryImages: [
        { color: 'bg-yellow-100', title: 'Sketches', description: 'Initial pencil sketches exploring different shapes and silhouettes for the characters.' },
        { color: 'bg-yellow-300', title: 'Color Studies', description: 'Testing various color combinations to ensure characters stand out from the background.' },
        { color: 'bg-yellow-50', title: 'Final Scene', description: 'A fully rendered scene showing the characters interacting in their environment.' }
      ]
    },
    { 
      id: 5, 
      category: 'UI Kits', 
      title: 'Dashboard', 
      color: 'bg-green-200', 
      textColor: 'text-green-600',
      size: 'h-72',
      description: 'Analytics dashboard for a SaaS platform. Focuses on data visualization and clean information architecture for complex datasets.',
      galleryImages: [
        { color: 'bg-green-100', title: 'Data Widgets', description: 'Modular widgets for displaying various types of data charts and graphs.' },
        { color: 'bg-green-300', title: 'Dark Mode', description: 'High-contrast dark mode version for reduced eye strain during long usage sessions.' },
        { color: 'bg-green-50', title: 'Mobile View', description: 'Responsive adaptation of the dashboard for monitoring key metrics on the go.' }
      ]
    },
    { 
      id: 6, 
      category: 'Logos', 
      title: 'Tech Startup', 
      color: 'bg-red-200', 
      textColor: 'text-red-600',
      size: 'h-64',
      description: 'Identity design for a fintech company. The logo conveys trust and speed, essential qualities for the financial sector.',
      galleryImages: [
        { color: 'bg-red-100', title: 'Symbolism', description: 'The arrow motif symbolizes growth and forward momentum.' },
        { color: 'bg-red-300', title: 'App Icon', description: 'Optimized version of the logo for mobile app icons and favicons.' },
        { color: 'bg-red-50', title: 'Brand Guidelines', description: 'Comprehensive manual detailing correct usage of the logo and brand assets.' }
      ]
    },
    { 
      id: 7, 
      category: 'Flyers', 
      title: 'Marketing Banner', 
      color: 'bg-indigo-200', 
      textColor: 'text-indigo-600',
      size: 'h-80',
      description: 'Digital marketing assets for a seasonal sale campaign. Optimized for high conversion rates across social media platforms.',
      galleryImages: [
        { color: 'bg-indigo-100', title: 'A/B Testing', description: 'Variations created to test different headlines and calls to action.' },
        { color: 'bg-indigo-300', title: 'Animation', description: 'Simple motion graphics added to static banners to grab attention.' },
        { color: 'bg-indigo-50', title: 'Results', description: 'Performance metrics showing a 20% increase in click-through rates.' }
      ]
    },
    { 
      id: 8, 
      category: 'Illustrations', 
      title: 'Digital Art', 
      color: 'bg-orange-200', 
      textColor: 'text-orange-600',
      size: 'h-96',
      description: 'Personal exploration of surreal landscapes using digital painting techniques. Inspired by dreams and nature.',
      galleryImages: [
        { color: 'bg-orange-100', title: 'Concept Art', description: 'Rough paintings establishing the mood and lighting of the piece.' },
        { color: 'bg-orange-300', title: 'Details', description: 'Close-up shots showing the intricate texture work and brush strokes.' },
        { color: 'bg-orange-50', title: 'Process Video', description: 'Time-lapse video showing the creation process from start to finish.' }
      ]
    },
  ];

  const filteredItems = filter === 'All' ? items : items.filter(item => item.category === filter);

  // Lock body scroll when modal is open
  React.useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedImage]);

  return (
    <>
      <div className="container mx-auto px-6">
        {/* ... (keep existing header and filters) ... */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            My <span className="text-primary">Portfolio</span>
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            A collection of my best work across various disciplines.
          </p>

          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'bg-primary text-white shadow-lg shadow-primary/30 scale-105'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <motion.div layout className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                key={item.id}
                className="break-inside-avoid"
              >
                <TiltCard>
                  <div
                    className={`relative group rounded-2xl overflow-hidden cursor-pointer ${item.size} ${item.color}`}
                    onClick={() => setSelectedImage(item)}
                  >
                    {/* Placeholder Image Content */}
                    <div className="absolute inset-0 flex items-center justify-center text-gray-500/50 text-4xl font-bold opacity-30">
                      {item.category}
                    </div>
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center text-white p-4">
                      <h3 className="text-xl font-bold mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        {item.title}
                      </h3>
                      <p className="text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        {item.category}
                      </p>
                      <ZoomIn className="mt-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-150" />
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Enhanced Lightbox Modal */}
      {selectedImage && createPortal(
        <AnimatePresence mode="wait">
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white overflow-y-auto"
          >
              <button
                className="fixed top-6 right-6 text-gray-800 bg-white/80 hover:bg-white rounded-full p-3 transition-all hover:scale-110 z-50 shadow-lg backdrop-blur-sm"
                onClick={() => setSelectedImage(null)}
              >
                <X size={32} />
              </button>
              
              {/* Hero Section */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`${selectedImage.color} h-screen flex items-center justify-center relative overflow-hidden`}
              >
                 <motion.div 
                   initial={{ scale: 1.2, opacity: 0 }}
                   animate={{ scale: 1, opacity: 1 }}
                   transition={{ duration: 1.2, ease: "easeOut" }}
                   className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                 />
                 <motion.div
                   initial={{ y: 100, opacity: 0 }}
                   animate={{ y: 0, opacity: 1 }}
                   transition={{ delay: 0.5, duration: 0.8 }}
                   className="text-center z-10"
                 >
                    <span className="block text-2xl md:text-3xl text-white/80 mb-4 font-light tracking-widest uppercase">{selectedImage.category}</span>
                    <span className="text-6xl md:text-9xl font-bold text-white mix-blend-overlay tracking-tighter">{selectedImage.title}</span>
                 </motion.div>
                 
                 <motion.div 
                   animate={{ y: [0, 10, 0] }}
                   transition={{ repeat: Infinity, duration: 2 }}
                   className="absolute bottom-12 text-white/80 flex flex-col items-center gap-2"
                 >
                   <span className="text-sm uppercase tracking-widest">Scroll Down</span>
                   <ArrowRight className="rotate-90" />
                 </motion.div>
              </motion.div>
              
              {/* Content Section */}
              <div className="bg-white relative z-10">
                {/* Project Info & Description */}
                <div className="max-w-4xl mx-auto p-8 md:p-24">
                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-24"
                  >
                    <p className="text-gray-600 leading-relaxed text-xl md:text-2xl max-w-3xl mx-auto font-light">
                      <TextReveal text={selectedImage.description} delay={0.2} className="justify-center leading-relaxed" />
                    </p>
                  </motion.div>

                  {/* Meta Grid */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-12 border-y border-gray-100 py-12 mb-12"
                  >
                    <div className="text-center">
                      <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Client</span>
                      <span className="font-bold text-xl text-gray-900">Confidential</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Year</span>
                      <span className="font-bold text-xl text-gray-900">2024</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Role</span>
                      <span className="font-bold text-xl text-gray-900">Lead Designer</span>
                    </div>
                    <div className="text-center">
                      <span className="block text-xs uppercase tracking-widest text-gray-400 mb-2">Deliverables</span>
                      <span className="font-bold text-xl text-gray-900">UI / UX</span>
                    </div>
                  </motion.div>
                </div>

                {/* Sticky Horizontal Scroll Section */}
                <HorizontalScrollGallery 
                  mainImage={{ color: selectedImage.color, title: 'Overview', description: 'A high-level view of the project scope and impact.' }}
                  images={selectedImage.galleryImages} 
                  color={selectedImage.color} 
                  containerRef={modalRef} 
                />

                {/* Footer Action */}
                <div className="h-[50vh] flex items-center justify-center bg-black text-white">
                   <motion.div
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.8 }}
                      className="text-center"
                   >
                      <h3 className="text-4xl md:text-6xl font-bold mb-8">Ready to start?</h3>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-12 py-6 bg-white text-black rounded-full font-bold text-xl hover:bg-gray-100 transition-all shadow-2xl"
                      >
                        View Live Project
                      </motion.button>
                   </motion.div>
                </div>
              </div>
          </motion.div>
        </AnimatePresence>,
        document.body
      )}
    </>
  );
};

export default SectionWrapper(Gallery, "gallery");

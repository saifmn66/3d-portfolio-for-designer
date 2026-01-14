import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import WebGuide from './components/WebGuide';

function App() {
  return (
    <Layout>
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <WebGuide />
    </Layout>
  );
}

export default App;

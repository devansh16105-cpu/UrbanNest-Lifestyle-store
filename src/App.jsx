import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategorySection from './components/CategorySection';
import FeaturedProducts from './components/FeaturedProducts';
import WhyChooseUs from './components/WhyChooseUs';
import About from './components/About';
import QueryForm from './components/QueryForm';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <CategorySection />
        <About />
        <WhyChooseUs />
        <QueryForm />
        <Contact />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}

export default App;

import React from 'react';
import { Nav } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Toaster } from 'sonner';

// Placeholder empty sections to be implemented
import { Hero } from './sections/Hero';
import { Services } from './sections/Services';
import { About } from './sections/About';
import { Testimonials } from './sections/Testimonials';
import { Portfolio } from './sections/Portfolio';
import { Contact } from './sections/Contact';

function App() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-gray-50 flex flex-col min-h-screen">
      <Nav />
      
      <main className="flex-1 w-full">
        <Hero />
        <Services />
        <About />
        <Testimonials />
        <Portfolio />
        <Contact />
      </main>

      <Footer />
      
      <Toaster position="bottom-right" richColors />
    </div>
  );
}

export default App;


import React from 'react';
import Header from './components/Header';
import Home from './views/Home';
import Gallery from './views/Gallery';
import Services from './views/Services';
import Contact from './views/Contact';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-gray-900 text-gray-100 font-sans">
      <Header />
      <main>
        <Home />
        <Gallery />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;

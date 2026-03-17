import React from 'react';
import Header from './components/Header';
import GuaranteeSection from './components/GuaranteeSection';
import FeaturesSection from './components/FeaturesSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />

      <main className="flex-grow">
        <GuaranteeSection />
        <FeaturesSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
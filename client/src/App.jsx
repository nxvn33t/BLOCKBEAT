import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CryptoBackground from './components/CryptoBackground';
import Ticker from './components/Ticker';

import Home from './pages/Home';
import Coins from './pages/Coins';
import Contact from './pages/Contact';
import About from './pages/About';
import CoinDetails from './pages/CoinDetails'; // <--- NEW IMPORT

function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <CryptoBackground />
        <Ticker />

        <div className="flex flex-col min-h-screen relative z-10">
          <Navbar />
          <div className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/coins" element={<Coins />} />
              <Route path="/coin/:id" element={<CoinDetails />} /> {/* <--- NEW ROUTE */}
              <Route path="/contact" element={<Contact />} />
              <Route path="/about" element={<About />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </AppProvider>
  );
}
export default App;
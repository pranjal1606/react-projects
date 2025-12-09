import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

//Pages
import Home from './Pages/Home';
import About from './Pages/About';
import Company from './Pages/Company';
import Design from './Pages/Design';
import News from './Pages/News';
import ContactUs from './Pages/ContactUs';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/company" element={<Company />} />
        <Route path="/design" element={<Design />} />
        <Route path="/news" element={<News />} />
        <Route path="/contactus" element={<ContactUs />} />
      </Routes>
    </Router>
  );
}

export default App;

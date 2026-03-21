import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Rooms from './components/Rooms';
import Bookings from './components/Bookings';
import Recommend from './components/Recommend';
import Navbar from './components/Navbar';
import './App.css';

const App = () => {
    return (
        <Router>
            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/rooms" element={<Rooms />} />
                <Route path="/bookings" element={<Bookings />} />
                <Route path="/recommend" element={<Recommend />} />
            </Routes>
        </Router>
    );
};

export default App;

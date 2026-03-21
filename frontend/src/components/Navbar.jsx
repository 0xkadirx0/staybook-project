import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <div className="navbar">
            <h2>StayBook</h2>
            <div>
                <Link to="/">Home</Link>
                <Link to="/rooms">Rooms</Link>
                <Link to="/bookings">My Bookings</Link>
                <Link to="/recommend">AI Recommend</Link>
                <a href="http://127.0.0.1:8000/docs" target="_blank" rel="noopener noreferrer">API Docs</a>
            </div>
        </div>
    );
};

export default Navbar;
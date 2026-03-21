import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', gap: '25px', backgroundColor: '#009dff', color: 'white', padding: '20px' }}>
            <h1 style={{ margin: 0 }}>StayBook</h1>
            <p style={{ margin: 0 }}>AI Powered Hotel Reservation System</p>

            <div style={{ display: 'flex', gap: '20px' }}>
                <Link to="/rooms" className="hero-button">View Rooms</Link>
                <Link to="/bookings" className="hero-button">My Bookings</Link>
                <Link to="/recommend" className="hero-button">AI Recommendation</Link>
            </div>
        </div>
    );
};

export default Home;
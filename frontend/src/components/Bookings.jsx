import React, { useState, useEffect } from 'react';

const Bookings = () => {
    const [bookings, setBookings] = useState([]);
    const [username, setUsername] = useState("");
    const [notification, setNotification] = useState(null);

    const showNotification = (message) => {
        setNotification(message);
        setTimeout(() => setNotification(null), 3000);
    };

    useEffect(() => {
        // Ensure no infinite loop by using strict dependency array
    }, []);

    const loadBookings = async () => {
        if (!username) {
            showNotification('⚠️ Enter your name first!');
            return;
        }

        try {
            const response = await fetch(`http://127.0.0.1:8000/bookings?username=${username}`);
            if (!response.ok) {
                throw new Error("Failed to fetch bookings");
            }
            const data = await response.json();
            setBookings(data);
        } catch (err) {
            showNotification('Failed to load bookings.');
        }
    };

    const cancelBooking = (bookingId) => {
        fetch(`http://127.0.0.1:8000/bookings/${bookingId}`, {
            method: 'DELETE',
        })
            .then(() => {
                showNotification('Cancelled!');
                loadBookings();
            })
            .catch(() => showNotification('Failed to cancel booking.'));
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
            {notification && (
                <div style={{
                    position: 'fixed',
                    top: '10px',
                    right: '10px',
                    backgroundColor: '#4caf50',
                    color: 'white',
                    padding: '10px',
                    borderRadius: '5px',
                    zIndex: 1000
                }}>
                    {notification}
                </div>
            )}

            <h1 style={{ textAlign: 'center', color: 'white' }}>My Bookings</h1>
            <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter your name"
                style={{ padding: '10px', borderRadius: '5px', marginBottom: '20px' }}
            />
            <button
                onClick={loadBookings}
                style={{ padding: '10px 20px', backgroundColor: '#009dff', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}
            >
                Load Bookings
            </button>

            {!bookings || bookings.length === 0 ? (
                <p style={{ color: 'white', textAlign: 'center', fontSize: '1.2rem' }}>No bookings found. Please check your name.</p>
            ) : (
                bookings.map((booking) => (
                    <div key={booking.id} style={{ backgroundColor: '#1a1a1a', padding: '25px', borderRadius: '12px', color: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', boxShadow: '0 4px 15px rgba(0,0,0,0.4)' }}>
                        <div>
                            <h3 style={{ margin: '0 0 10px 0', color: '#009dff' }}>Booking #{booking.id}</h3>
                            <p style={{ margin: '0 0 5px 0', fontSize: '1.1rem' }}>
                                Room: {booking.room?.name || booking.room_name || `Room ID: ${booking.room_id}`}
                            </p>
                            <p style={{ margin: 0, color: '#aaa' }}>Status: {booking.status || 'Confirmed'}</p>
                        </div>
                        <button
                            onClick={() => cancelBooking(booking.id)}
                            style={{ backgroundColor: '#ff4d4d', color: 'white', border: 'none', padding: '12px 20px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', fontSize: '1rem' }}
                        >
                            Cancel
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};

export default Bookings;
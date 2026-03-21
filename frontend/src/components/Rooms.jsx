import React, { useState, useEffect } from 'react';

function Rooms() {
  const [rooms, setRooms] = useState([]);

  useEffect(() => {
    fetch('http://127.0.0.1:8000/rooms/')
      .then((res) => res.json())
      .then((data) => setRooms(data))
      .catch((err) => console.error("Error fetching rooms:", err));
  }, []);

  const handleBook = async (roomId) => {
    const userName = window.prompt("Enter your name to confirm the booking:");
    if (!userName) return;
    
    try {
      const response = await fetch('http://127.0.0.1:8000/bookings/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ room_id: roomId, user_name: userName })
      });
      
      if (response.ok) {
        window.alert("Booking confirmed successfully! 🎉");
      } else {
        window.alert("Failed to book the room.");
      }
    } catch (error) {
      console.error("Booking error:", error);
      window.alert("Error connecting to the server. Is the backend running?");
    }
  };

  return (
    <div style={{ backgroundColor: '#121212', minHeight: '100vh', paddingBottom: '50px' }}>
      
      <div style={{ backgroundColor: '#009dff', padding: '60px 20px', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', margin: '0 0 10px 0', color: 'white' }}>Find Your Perfect Room</h1>
        <p style={{ fontSize: '1.2rem', margin: 0, color: '#f0f0f0' }}>Luxury & Comfort at the Best Price</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
        {rooms.length === 0 ? (
          <p style={{ color: 'white', textAlign: 'center', gridColumn: '1 / -1', fontSize: '1.5rem' }}>Loading rooms...</p>
        ) : (
          rooms.map((room) => (
            <div key={room.id} style={{ backgroundColor: '#1a1a1a', borderRadius: '15px', overflow: 'hidden', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 15px rgba(0,0,0,0.3)' }}>
              
              <img 
                src={
                  room.name.includes('Deluxe') 
                    ? 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80' 
                    : room.name.includes('Suite') 
                    ? 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80' 
                    : 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80'
                }
                alt={room.name} 
                style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
              />
              
              <div style={{ padding: '25px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ margin: '0 0 10px 0', color: '#fff', fontSize: '1.5rem' }}>{room.name}</h3>
                <p style={{ color: '#aaa', marginBottom: '15px' }}>{room.description || 'Nice room with great view'}</p>
                <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#009dff', marginTop: 'auto', marginBottom: '20px' }}>
                  Price: ${room.price}
                </p>
                
                <button 
                  onClick={() => handleBook(room.id)}
                  style={{ width: '100%', padding: '15px', backgroundColor: '#009dff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1.1rem', fontWeight: 'bold' }}
                >
                  Book Now
                </button>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Rooms;
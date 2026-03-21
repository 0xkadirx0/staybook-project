import React, { useState } from 'react';

const Recommend = () => {
    const [budget, setBudget] = useState('');
    const [recommendation, setRecommendation] = useState(null);
    const [loading, setLoading] = useState(false);

    const getRecommendation = async () => {
        if (!budget) {
            alert('Enter your budget!');
            return;
        }

        setLoading(true);
        setRecommendation("Thinking...");

        try {
            const res = await fetch(`http://127.0.0.1:8000/recommend?budget=${budget}`);
            if (!res.ok) {
                const errorData = await res.json();
                throw new Error(errorData.detail || 'Failed to fetch recommendations');
            }

            const data = await res.json();
            setRecommendation(data);
        } catch (error) {
            console.error('Error fetching recommendations:', error);
            setRecommendation("Error connecting to server. Is the backend terminal running?");
        }
        setLoading(false);
    };

    return (
        <div>
            <div className="header">
                <h1>AI Room Recommendation 🤖</h1>
                <p>Find the best room for your budget</p>
            </div>

            <div className="booking-box">
                <input
                    type="number"
                    placeholder="Enter your budget..."
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    style={{ 
                        padding: '12px', 
                        width: '250px', 
                        borderRadius: '8px', 
                        border: '1px solid #555', 
                        backgroundColor: '#222', 
                        color: 'white', 
                        fontSize: '1rem', 
                        outline: 'none' 
                    }}
                />
                <button 
                    onClick={getRecommendation} 
                    style={{ 
                        padding: '12px 20px', 
                        marginLeft: '10px', 
                        backgroundColor: '#009dff', 
                        color: 'white', 
                        border: 'none', 
                        borderRadius: '8px', 
                        cursor: 'pointer', 
                        fontSize: '1rem', 
                        fontWeight: 'bold' 
                    }}
                >
                    Get Recommendation
                </button>
            </div>

            {recommendation && typeof recommendation === 'object' && recommendation.room && (
                <div style={{ marginTop: '30px', padding: '30px', backgroundColor: '#1a1a1a', borderRadius: '15px', color: 'white', maxWidth: '600px', margin: '30px auto', boxShadow: '0 4px 20px rgba(0,157,255,0.2)', textAlign: 'left', borderLeft: '5px solid #009dff' }}>
                    
                    <img 
                        src={
                            recommendation.room.includes('Deluxe') 
                                ? 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80' 
                                : recommendation.room.includes('Suite') 
                                ? 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80' 
                                : 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80'
                        } 
                        alt={recommendation.room} 
                        style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '10px', marginBottom: '20px', boxShadow: '0 4px 10px rgba(0,0,0,0.3)' }} 
                    />

                    <h3 style={{ color: '#009dff', margin: '0 0 10px 0', fontSize: '1.8rem' }}>🏠 {recommendation.room}</h3>
                    <p style={{ fontSize: '1.2rem', margin: '5px 0', fontWeight: 'bold' }}>💰 Price: ${recommendation.price}</p>
                    {recommendation.tier && <p style={{ fontSize: '1rem', color: '#ffd700', margin: '5px 0' }}>⭐ Tier: {recommendation.tier}</p>}
                    
                    <hr style={{ borderColor: '#333', margin: '15px 0' }} />
                    <p style={{ fontSize: '1.1rem', lineHeight: '1.6', margin: 0 }}>💡 <strong>AI Reason:</strong> {recommendation.reason || "Best match for your budget."}</p>
                    
                    <button 
                        onClick={() => {
                            window.alert(`Great choice! Redirecting you to book the ${recommendation.room}...`);
                            window.location.href = '/rooms';
                        }}
                        style={{ marginTop: '25px', width: '100%', padding: '15px', backgroundColor: '#009dff', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '1.2rem', fontWeight: 'bold', boxShadow: '0 4px 10px rgba(0, 157, 255, 0.3)' }}
                    >
                        🏨 Book This Room
                    </button>

                </div>
            )}
        </div>
    );
};

export default Recommend;
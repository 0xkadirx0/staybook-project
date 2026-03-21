from fastapi import FastAPI, Depends, HTTPException, Query
from sqlalchemy.orm import Session
import models, database, schemas, services
from fastapi.middleware.cors import CORSMiddleware
from typing import List

app = FastAPI(
    title="StayBook API",
    description="AI-powered hotel room reservation and recommendation system",
    version="1.0.0"
)

# Enable CORS for frontend communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create database tables
models.Base.metadata.create_all(bind=database.engine)


def get_db():
    """Dependency to get database session."""
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ============ HEALTH CHECK ============
@app.get("/")
def read_root():
    """Health check endpoint."""
    return {
        "message": "StayBook API running",
        "version": "1.0.0",
        "status": "healthy"
    }


# ============ ROOMS ENDPOINTS ============
@app.get("/rooms", response_model=List[schemas.Room])
def get_rooms(db: Session = Depends(get_db)):
    """Retrieve all available rooms."""
    return services.get_rooms(db)


@app.get("/rooms/all", response_model=List[schemas.Room])
def get_all_rooms(db: Session = Depends(get_db)):
    """Retrieve all rooms including unavailable ones."""
    return services.get_all_rooms(db)


@app.get("/rooms/{room_id}", response_model=schemas.Room)
def get_room(room_id: int, db: Session = Depends(get_db)):
    """Retrieve a specific room by ID."""
    room = services.get_room_by_id(db, room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    return room


@app.post("/rooms", response_model=schemas.Room)
def create_room(room: schemas.RoomCreate, db: Session = Depends(get_db)):
    """Create a new room."""
    return services.create_room(db, room)


@app.put("/rooms/{room_id}", response_model=schemas.Room)
def update_room(room_id: int, room: schemas.RoomCreate, db: Session = Depends(get_db)):
    """Update an existing room."""
    updated_room = services.update_room(db, room_id, room)
    if not updated_room:
        raise HTTPException(status_code=404, detail="Room not found")
    return updated_room


@app.delete("/rooms/{room_id}")
def delete_room(room_id: int, db: Session = Depends(get_db)):
    """Delete a room."""
    success = services.delete_room(db, room_id)
    if not success:
        raise HTTPException(status_code=404, detail="Room not found")
    return {"message": "Room deleted successfully"}


# ============ USERS ENDPOINTS ============
@app.get("/users", response_model=List[schemas.User])
def get_users(db: Session = Depends(get_db)):
    """Retrieve all users."""
    return services.get_users(db)


@app.get("/users/{user_id}", response_model=schemas.User)
def get_user(user_id: int, db: Session = Depends(get_db)):
    """Retrieve a specific user by ID."""
    user = services.get_user_by_id(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user


@app.post("/users", response_model=schemas.User)
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    """Create a new user."""
    # Check if user with email already exists
    if user.email:
        existing_user = services.get_user_by_email(db, user.email)
        if existing_user:
            raise HTTPException(status_code=400, detail="Email already registered")
    return services.create_user(db, user)


# ============ BOOKINGS ENDPOINTS ============
@app.get("/bookings", response_model=List[schemas.Booking])
def get_bookings(db: Session = Depends(get_db)):
    """Retrieve all bookings."""
    return services.get_bookings(db)


@app.get("/bookings/{booking_id}", response_model=schemas.Booking)
def get_booking(booking_id: int, db: Session = Depends(get_db)):
    """Retrieve a specific booking by ID."""
    booking = services.get_booking_by_id(db, booking_id)
    if not booking:
        raise HTTPException(status_code=404, detail="Booking not found")
    return booking


@app.post("/bookings", response_model=schemas.Booking)
def create_booking(booking: schemas.BookingCreate, db: Session = Depends(get_db)):
    """Create a new booking."""
    # Verify room exists
    room = services.get_room_by_id(db, booking.room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    
    return services.create_booking(db, booking)


@app.post("/book")
def book_room(booking: schemas.BookingCreate, db: Session = Depends(get_db)):
    """Legacy booking endpoint for backward compatibility."""
    room = services.get_room_by_id(db, booking.room_id)
    if not room:
        raise HTTPException(status_code=404, detail="Room not found")
    
    services.create_booking(db, booking)
    return {"message": "Room booked successfully"}


@app.delete("/bookings/{booking_id}")
def cancel_booking(booking_id: int, db: Session = Depends(get_db)):
    """Cancel a booking."""
    success = services.cancel_booking(db, booking_id)
    if not success:
        raise HTTPException(status_code=404, detail="Booking not found")
    return {"message": "Booking cancelled successfully"}


# ============ AI RECOMMENDATION ENDPOINTS ============
@app.get("/recommend")
def recommend_room(budget: float = Query(..., gt=0), db: Session = Depends(get_db)):

    recommendation = services.recommend_room(db, budget)  
    return recommendation

@app.get("/recommendations/budget")
def get_recommendations_by_budget(budget: float = Query(..., gt=0), db: Session = Depends(get_db)):
    """Get all rooms recommended for a specific budget."""
    rooms = services.get_recommendations_by_budget(db, budget)
    return {
        "budget": budget,
        "count": len(rooms),
        "rooms": rooms
    }


# ============ PAYMENTS ENDPOINTS ============
@app.get("/payments", response_model=List[schemas.Payment])
def get_payments(db: Session = Depends(get_db)):
    """Retrieve all payments."""
    return services.get_payments(db)


@app.post("/payments", response_model=schemas.Payment)
def create_payment(payment: schemas.PaymentCreate, db: Session = Depends(get_db)):
    """Create a new payment record."""
    return services.create_payment(db, payment)


# ============ STATISTICS & ANALYTICS ============
@app.get("/stats")
def get_statistics(db: Session = Depends(get_db)):
    """Get system statistics."""
    total_rooms = len(services.get_all_rooms(db))
    available_rooms = len(services.get_rooms(db))
    total_bookings = len(services.get_bookings(db))
    total_users = len(services.get_users(db))
    
    return {
        "total_rooms": total_rooms,
        "available_rooms": available_rooms,
        "total_bookings": total_bookings,
        "total_users": total_users,
        "occupancy_rate": round((total_bookings / total_rooms * 100) if total_rooms > 0 else 0, 2)
    }

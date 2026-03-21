from sqlalchemy.orm import Session
import models, schemas
from typing import List, Optional


# ============ ROOMS ============
def get_rooms(db: Session) -> List[models.Room]:
    return db.query(models.Room).filter(models.Room.available == True).all()


def get_all_rooms(db: Session) -> List[models.Room]:
    return db.query(models.Room).all()


def get_room_by_id(db: Session, room_id: int) -> Optional[models.Room]:
    return db.query(models.Room).filter(models.Room.id == room_id).first()


def create_room(db: Session, room: schemas.RoomCreate) -> models.Room:
    db_room = models.Room(
        name=room.name,
        description=room.description,
        price=room.price,
        capacity=room.capacity,
        amenities=room.amenities,
        available=room.available
    )
    db.add(db_room)
    db.commit()
    db.refresh(db_room)
    return db_room


def update_room(db: Session, room_id: int, room: schemas.RoomCreate) -> Optional[models.Room]:
    db_room = db.query(models.Room).filter(models.Room.id == room_id).first()

    if not db_room:
        return None

    db_room.name = room.name
    db_room.description = room.description
    db_room.price = room.price
    db_room.capacity = room.capacity
    db_room.amenities = room.amenities
    db_room.available = room.available

    db.commit()
    db.refresh(db_room)
    return db_room


def delete_room(db: Session, room_id: int) -> bool:
    db_room = db.query(models.Room).filter(models.Room.id == room_id).first()

    if not db_room:
        return False

    db.delete(db_room)
    db.commit()
    return True


# ============ USERS ============
def get_users(db: Session) -> List[models.User]:
    return db.query(models.User).all()


def get_user_by_id(db: Session, user_id: int) -> Optional[models.User]:
    return db.query(models.User).filter(models.User.id == user_id).first()


def get_user_by_email(db: Session, email: str) -> Optional[models.User]:
    return db.query(models.User).filter(models.User.email == email).first()


def create_user(db: Session, user: schemas.UserCreate) -> models.User:
    db_user = models.User(
        name=user.name,
        email=user.email,
        phone=user.phone
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


# ============ BOOKINGS ============
def create_booking(db: Session, booking: schemas.BookingCreate) -> models.Booking:
    db_booking = models.Booking(
        room_id=booking.room_id,
        user_id=booking.user_id,
        user_name=booking.user_name,
        check_in=booking.check_in,
        check_out=booking.check_out,
        total_price=booking.total_price,
        status=booking.status
    )
    db.add(db_booking)
    db.commit()
    db.refresh(db_booking)
    return db_booking


def get_bookings(db: Session) -> List[models.Booking]:
    return db.query(models.Booking).all()


def get_booking_by_id(db: Session, booking_id: int) -> Optional[models.Booking]:
    return db.query(models.Booking).filter(models.Booking.id == booking_id).first()


# 🔥🔥🔥 الحذف النهائي الحقيقي
def cancel_booking(db: Session, booking_id: int) -> bool:
    db_booking = db.query(models.Booking).filter(models.Booking.id == booking_id).first()

    if not db_booking:
        return False

    db.delete(db_booking)   # حذف فعلي
    db.commit()             # حفظ

    return True


# ============ AI RECOMMENDATION ============
def recommend_room(db: Session, budget: float):

    rooms = db.query(models.Room).filter(
        models.Room.price <= budget,
        models.Room.available == True
    ).all()

    if not rooms:
        cheapest = db.query(models.Room).filter(
            models.Room.available == True
        ).order_by(models.Room.price).first()

        if not cheapest:
            return {
                "room": "No rooms available",
                "price": 0,
                "score": 0,
                "tier": "N/A",
                "reason": "No rooms available right now."
            }

        return {
            "room": cheapest.name,
            "price": cheapest.price,
            "score": 60,
            "tier": "Budget",
            "reason": "Showing cheapest available room."
        }

    best_room = max(rooms, key=lambda r: r.price)

    score = int((best_room.price / budget) * 100)

    if score >= 85:
        tier = "Premium"
        reason = "Excellent match for your budget."
    elif score >= 60:
        tier = "Comfort"
        reason = "Balanced price and comfort."
    else:
        tier = "Budget"
        reason = "Affordable option."

    return {
        "room": best_room.name,
        "price": best_room.price,
        "score": score,
        "tier": tier,
        "reason": reason
    }
# ============ PAYMENTS ============
def create_payment(db: Session, payment: schemas.PaymentCreate) -> models.Payment:
    db_payment = models.Payment(
        booking_id=payment.booking_id,
        amount=payment.amount,
        payment_method=payment.payment_method,
        status=payment.status
    )
    db.add(db_payment)
    db.commit()
    db.refresh(db_payment)
    return db_payment


def get_payments(db: Session) -> List[models.Payment]:
    return db.query(models.Payment).all()
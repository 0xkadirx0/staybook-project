from pydantic import BaseModel
from datetime import datetime
from typing import Optional


# -------- Room --------
class RoomBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: float
    capacity: int = 2
    amenities: Optional[str] = None
    available: bool = True


class RoomCreate(RoomBase):
    pass


class Room(RoomBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True


# -------- User --------
class UserBase(BaseModel):
    name: str
    email: Optional[str] = None
    phone: Optional[str] = None


class UserCreate(UserBase):
    pass


class User(UserBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True


# -------- Booking --------
class BookingBase(BaseModel):
    room_id: int
    user_name: str
    user_id: Optional[int] = None
    check_in: Optional[datetime] = None
    check_out: Optional[datetime] = None
    total_price: Optional[float] = None
    status: str = "pending"


class BookingCreate(BookingBase):
    pass


class Booking(BookingBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True


# -------- Recommendation --------
class RecommendationBase(BaseModel):
    budget: float
    room_id: Optional[int] = None
    user_id: Optional[int] = None


class RecommendationCreate(RecommendationBase):
    pass


class Recommendation(RecommendationBase):
    id: int
    score: float
    created_at: datetime

    class Config:
        orm_mode = True


# -------- Payment --------
class PaymentBase(BaseModel):
    amount: float
    payment_method: Optional[str] = None
    booking_id: Optional[int] = None
    status: str = "pending"


class PaymentCreate(PaymentBase):
    pass


class Payment(PaymentBase):
    id: int
    created_at: datetime

    class Config:
        orm_mode = True

# StayBook - AI-Powered Hotel Room Reservation and Recommendation System

## 1. Introduction

StayBook is a full-stack web application developed to simplify hotel room reservation and enhance user experience through intelligent recommendations. The system enables users to browse available rooms, make bookings, and receive personalized room suggestions based on their budget.

This project was developed as part of the **SWE314 - Web Programming course**, demonstrating the integration of frontend and backend technologies along with a basic AI-driven feature.

---

## 2. Business Problem

Traditional hotel booking systems often lack simplicity and personalization. Users face difficulties in:

* Finding suitable rooms quickly
* Comparing prices and features efficiently
* Receiving recommendations tailored to their needs

StayBook addresses these challenges by providing a clean interface and an intelligent recommendation system that helps users choose the best room based on their budget.

---

## 3. System Architecture

The system follows a **Client-Server Architecture**:

### Frontend

* Built using **HTML, CSS, and JavaScript**
* Provides user interface for:

  * Viewing rooms
  * Booking rooms
  * Viewing bookings
  * AI recommendations
* Communicates with backend using **Fetch API**

### Backend

* Developed using **FastAPI (Python)**
* Handles:

  * Rooms management
  * Users management
  * Bookings system
  * Payments
  * AI recommendation logic
* Uses **Pydantic** for validation
* Uses **SQLAlchemy ORM** for database interaction

---

## 4. Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* Fetch API

### Backend

* Python
* FastAPI
* SQLAlchemy
* SQLite
* Pydantic

---

## 5. Data Model Overview

The system database consists of the following main entities:

| Entity         | Description                                     |
| -------------- | ----------------------------------------------- |
| Room           | Stores room details (name, price, availability) |
| User           | Stores user information                         |
| Booking        | Stores reservation data                         |
| Payment        | Stores payment records                          |
| Recommendation | Stores recommendation results                   |

---

## 6. API Endpoints

### Rooms

* GET `/rooms`
* GET `/rooms/all`
* GET `/rooms/{id}`
* POST `/rooms`
* PUT `/rooms/{id}`
* DELETE `/rooms/{id}`

### Users

* GET `/users`
* GET `/users/{id}`
* POST `/users`

### Bookings

* GET `/bookings`
* GET `/bookings/{id}`
* POST `/bookings`
* POST `/book`
* DELETE `/bookings/{id}`

### AI Recommendation

* GET `/recommend?budget=value`
* GET `/recommendations/budget?budget=value`

### Payments

* GET `/payments`
* POST `/payments`

### Statistics

* GET `/stats`

---

## 7. AI Recommendation Logic

The system includes a simple AI-based recommendation feature designed to assist users in selecting the most suitable room.

### How it works:

1. Filters available rooms based on the user's budget
2. Selects rooms within the budget range
3. Calculates a matching score
4. Returns the best-matching room

### Tier Classification:

* **Premium** → Best match
* **Comfort** → Balanced option
* **Budget** → Lowest price option

### Fallback Mechanism:

If no room matches the budget, the system automatically returns the cheapest available room.

---

## 8. Project Structure

```
staybook-project/
│
├── frontend/
│
├── main.py
├── models.py
├── schemas.py
├── services.py
├── database.py
├── requirements.txt
│
├── style.css
│
├── README.md
├── REPORT.md
│
├── responsibilities/
│   ├── 220911541.md
│   ├── 229913331.md
│   ├── 2309111039.md
│   ├── 2309116154.md
│   └── 2309116264.md
```

---

## 9. Challenges

* Integrating frontend with backend APIs
* Handling asynchronous requests using Fetch API
* Designing a simple but effective recommendation system
* Managing database operations using SQLAlchemy

---

## 10. Future Improvements

* Upgrade frontend to React for better scalability
* Implement authentication and user accounts
* Improve AI recommendation using machine learning models
* Deploy the system online

---

## 11. Team Responsibilities

| Student ID | Responsibility                             |
| ---------- | ------------------------------------------ |
| 229913331  | Backend development, API design, AI logic  |
| 220911541  | Frontend design and UI                     |
| 2309111039 | Frontend logic and API integration         |
| 2309116154 | JavaScript functionality and data handling |
| 2309116264 | Testing, documentation, and presentation   |

---

## 12. Conclusion

StayBook successfully demonstrates a complete full-stack web application that integrates a backend API with a dynamic frontend interface.

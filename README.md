# StayBook - AI-Powered Hotel Room Reservation System

StayBook is a full-stack web application designed to simplify hotel room reservation and enhance user experience through intelligent recommendations. The system integrates a modern frontend with a FastAPI backend and provides an AI-driven recommendation feature.

---

## 🚀 Features

* **Full-Stack Integration**: Seamless communication between frontend and backend using REST APIs.
* **AI Recommendation Engine**: Suggests the best room based on user budget and availability.
* **Room Management**: View available rooms with real-time details and pricing.
* **Booking System**: Book and cancel reservations easily.
* **Interactive UI**: Clean and responsive interface for better user experience.
* **API Documentation**: Fully documented endpoints using Swagger UI.

---

## 🧠 Business Problem

Many hotel booking systems are complex and do not provide personalized recommendations. Users often struggle to:

* Find suitable rooms quickly
* Compare options efficiently
* Choose based on their budget

StayBook solves this by offering a simple booking interface combined with an intelligent recommendation system.

---

## 🛠️ Technologies Used

### Frontend

* HTML5
* CSS3
* JavaScript (Vanilla JS)
* Fetch API

### Backend

* Python
* FastAPI
* SQLAlchemy ORM
* Pydantic

### Database

* SQLite

---

## 🧩 System Architecture

The application follows a **Client-Server Architecture**:

* **Frontend** handles UI and user interaction
* **Backend** provides REST APIs
* **Communication** is done using Fetch API

---

## 🤖 AI Recommendation Logic

The system includes a simple AI-based recommendation feature:

1. Filters rooms within the user’s budget
2. Calculates the closest price match
3. Assigns a recommendation tier:

   * Premium → Best match
   * Comfort → Balanced option
   * Budget → Cheapest option

If no match is found, the system returns the cheapest available room.

---

## 📡 API Endpoints

The backend provides RESTful APIs for:

* Rooms management
* Users management
* Bookings system
* Payments
* AI recommendations

Swagger UI is available at:

```id="p4z6xy"
http://127.0.0.1:8000/docs
```

---

## 📦 Project Structure

```id="7m9g2q"
staybook/
├── main.py              # FastAPI entry point
├── models.py            # Database models
├── schemas.py           # Data validation
├── services.py          # Business logic + AI
├── database.py          # DB configuration
├── requirements.txt     # Dependencies
├── REPORT.md            # Full report
├── responsibilities/    # Team contributions
└── *.html               # Frontend pages
```

---

## ⚙️ Setup Instructions

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Run Backend

```bash
uvicorn main:app --reload
```

### 3. Access API Docs

Open:

```
http://127.0.0.1:8000/docs
```

### 4. Run Frontend

Open `index.html` in your browser.

---

## 👥 Team Responsibilities

Each team member’s work is documented inside the `responsibilities/` folder using their student ID.

---

## 📄 Documentation

* Full explanation: `REPORT.md`
* Individual contributions: `responsibilities/`

---

## Screenshots

### Rooms Page
![Rooms Page](screenshots/rooms-page.jpeg)

### API Documentation
![API Documentation](screenshots/api-docs.jpeg)

### My Bookings
![My Bookings](screenshots/my-bookings.jpeg)

### AI Recommendation
![AI Recommendation](screenshots/ai-recommendation.jpeg)


## 🎯 Conclusion

StayBook demonstrates a complete full-stack application integrating frontend, backend APIs, and a simple AI recommendation system. The project solves a real-world booking problem while showcasing modern web development practices.

---

Developed as part of the **SWE314 Web Programming course**.

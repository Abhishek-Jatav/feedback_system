## Screenshots

![Homepage](screenshots/screen.png)

---

# 🌟 Feedback App

A full-stack web application to **collect, display, and analyze user feedback**, built with **React.js (frontend), FastAPI (backend), and MongoDB (database)**.

---

## ✅ Features

* **Submit Feedback**: Users can submit their name, email, rating (1–5), and comment.
* **View Feedbacks**: See all feedbacks sorted by latest submission.
* **Filter by Rating**: Filter feedbacks based on rating.
* **Average Rating**: Displays the average rating and total number of feedbacks.
* **Delete Feedback**: Remove a feedback if needed (admin feature).
* **Real-time Updates**: Frontend updates automatically after a new submission.
* **Validated & Secure**: Backend validates inputs and prevents invalid data.

---

## 🛠 Tech Stack

| Layer         | Technology               |
| ------------- | ------------------------ |
| Frontend      | React.js                 |
| Backend       | FastAPI                  |
| Database      | MongoDB                  |
| API Testing   | Thunder Client / Postman |
| CORS Handling | FastAPI CORSMiddleware   |

---

## 📁 Project Structure

### Backend (FastAPI)

```
backend/
│
├─ main.py              # FastAPI server & endpoints
├─ database.py          # MongoDB connection
├─ models.py            # Pydantic models
└─ requirements.txt     # Python dependencies
```

### Frontend (React)

```
frontend/
│
├─ src/
│ ├─ App.js             # Main component + form + list + average rating
│ ├─ index.js           # React entry point
│ └─ ...
├─ package.json         # NPM dependencies
└─ public/
```

---

## 🔧 Installation & Setup

### 1. Backend Setup

```bash
# Clone the repo
git clone <repo-url>
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate    # Linux/Mac
venv\Scripts\activate       # Windows

# Install dependencies
pip install -r requirements.txt

# Start server
uvicorn main:app --reload
```

**Backend runs at:** `http://127.0.0.1:8000`

---

### 2. Frontend Setup

```bash
cd frontend
npm install
npm start
```

**Frontend runs at:** `http://localhost:3000`

> Make sure backend is running before testing the frontend.

---

## 📝 API Endpoints

| Method | Endpoint            | Description                                    |
| ------ | ------------------- | ---------------------------------------------- |
| GET    | `/`                 | API health check                               |
| GET    | `/test-db`          | Test MongoDB connection                        |
| POST   | `/feedback`         | Submit a new feedback                          |
| GET    | `/feedback`         | Get all feedbacks (optional `?rating=` filter) |
| GET    | `/feedback/average` | Get average rating and total feedbacks         |
| DELETE | `/feedback/{id}`    | Delete feedback by ID                          |

---

## 🎨 Frontend Features

* Feedback form with **name, email, rating, comment**
* List of feedbacks with **latest on top**
* **Average rating** displayed above the list
* **Automatic refresh** after new submission

---

## ✅ Testing & Verification

* All backend endpoints tested using **Thunder Client**
* CORS enabled for React frontend
* MongoDB verified manually
* Frontend console verifies API calls before form submission
* Validation ensures rating is between **1–5**
* Clean error handling and success messages

---

## 💡 Key Learnings / Highlights

* End-to-end full-stack app with separate frontend & backend
* Proper API validation with FastAPI and Pydantic
* Real-time updates in React using fetch and state management
* CORS handling for smooth frontend-backend communication
* Database best practices: correct data types, aggregation, and sorting

---

## 🔥 Pro Tips

* Always test backend independently before integrating frontend
* Keep MongoDB field types consistent to avoid subtle bugs
* Use CORS middleware for frontend-backend integration
* Display average ratings using MongoDB aggregation — shows real-world data handling skills

---

## 📸 Screenshots

*(Add screenshots here)*

* Feedback Form UI
* Feedback list
* Average rating display

---

## 🎯 Next Steps / Improvements

* Add pagination for large feedback lists
* Add user authentication for admin deletion
* Style with Tailwind CSS / Material UI for a polished UI
* Add real-time updates with WebSockets

---

## 👨‍💻 Author

**Abhishek – Full Stack Developer / Open to opportunities**
LinkedIn: [www.linkedin.com/in/abhishek-jatav-067946261](http://www.linkedin.com/in/abhishek-jatav-067946261)
GitHub: [https://github.com/Abhishek-Jatav/](https://github.com/Abhishek-Jatav/)

---

## 🚀 Project Status: ✅ Completed & Fully Functional


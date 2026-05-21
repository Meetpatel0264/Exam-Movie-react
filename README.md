# 🎬 CineVault - Premium Movie Library Application

![CineVault Banner](./src/screenshots/img2.png)

CineVault is a modern **movie library web application** built with **React.js** that allows users to search movies, explore detailed information, and maintain a personalized watchlist. The project focuses on **clean architecture, centralized state management, authentication simulation, and modern UI/UX design**.

Users can create accounts, search movies in real-time, explore detailed movie metadata, and maintain a **persistent watchlist unique to their account**.

---

# 🚀 Live Demo

🔗 **Live Preview:** [Click to Preview](https://react-projects-wheat-pi.vercel.app/) <br>
🔗 **GitHub Repository:** [Click for Repo](https://github.com/masterSahil/React-Projects/tree/main/Movie-Management-System)

---

# ✨ Features

## 🔐 Authentication System

* Sign Up and Sign In functionality
* Prevents duplicate account creation
* User sessions stored securely using localStorage

## 🎬 Movie Search

* Real-time movie search using **OMDb API**
* Loading states for smooth UX
* Handles empty results gracefully

## 📄 Detailed Movie Information

* Dynamic routes `/movie/:id`
* Displays:

  * Plot
  * Cast
  * Director
  * Genre
  * IMDb rating

## ❤️ Personalized Watchlist

* Users can save movies to their watchlist
* Watchlists are **user-specific**
* Data persists using localStorage

## 🔒 Protected Routes

* Dashboard and Watchlist routes require authentication

## 🔔 Premium User Feedback

* Toast notifications for actions like:

  * Login
  * Movie saved
  * Movie removed

## 🛡️ Error Handling

* Fallback UI for broken movie images
* API failure handling
* UI never breaks during errors

---

# 🖼️ Screenshots

## Authentication

![Login](./src/screenshots/img1.png)

## Movie Dashboard
![Dashboard](./src/screenshots/img2.png)

## Movie Details

![Details](./src/screenshots/img5.png)

## Watchlist
![Watchlist](./src/screenshots/img4.png)

## Searching
![Searching](./src/screenshots/img3.png)

---

# 🛠️ Tech Stack

### Frontend

* React.js (v18)
* React Router DOM (v6)
* Redux Toolkit
* React Redux

### Styling

* Tailwind CSS

### API & Networking

* Axios
* OMDb API

### UI Experience

* React Hot Toast

---

# 📦 Installation

Clone the repository

```bash
git clone https://github.com/masterSahil/React-Projects/tree/main/Movie-Management-System
cd Movie-Management-System
```

Install dependencies

```bash
npm install
```

Install required packages (if missing)

```bash
npm install @reduxjs/toolkit react-redux react-router-dom axios react-hot-toast tailwindcss
```

---

# 🔑 API Configuration

This project uses the **OMDb API**.

Get a free API key from:

[https://www.omdbapi.com/apikey.aspx](https://www.omdbapi.com/apikey.aspx)

Then update your API config file:

```javascript
export const API_KEY = "YOUR_OMDB_API_KEY";
export const BASE_URL = "https://www.omdbapi.com/";
```

---

# ▶️ Run the Project

```bash
npm start
```

or if using Vite

```bash
npm run dev
```

Open in browser:

```
http://localhost:3000
```

---

# 📁 Project Structure

```
src
 ┣ assets
 ┃ ┗ redux
 ┃   ┣ movieslice.js
 ┃   ┗ store.js
 ┃
 ┣ components
 ┃ ┣ MovieDetails.jsx
 ┃ ┣ MovieList.jsx
 ┃ ┣ MovieSearch.jsx
 ┃ ┣ Navbar.jsx
 ┃ ┣ PrivateRoute.jsx
 ┃ ┗ Watchlist.jsx
 ┃
 ┣ pages
 ┃ ┗ Login.jsx
 ┃
 ┣ App.jsx
 ┗ index.css
```

---

# 💡 Usage

### 1️⃣ Create Account

Register with name, email, and password.

### 2️⃣ Search Movies

Use the search bar to find movies instantly.

### 3️⃣ Save Movies

Click the **heart icon** to add movies to your watchlist.

### 4️⃣ View Details

Click any movie card to open detailed information.

### 5️⃣ Switch Users

Log out and sign in with another account.

Each user has their **own private movie vault**.

---

# 📌 Key Learning Outcomes

This project demonstrates practical knowledge of:

* Advanced Redux Toolkit state management
* Asynchronous API calls with Thunks
* Protected routing in React
* Persistent storage using localStorage
* Dynamic routing
* Error handling in production-ready UI
* Clean scalable folder structure

---

# ⭐ Support

If you found this project helpful, consider **starring the repository**.

It helps others discover the project and motivates further improvements.

---

# 👨‍💻 Author

**Sahil**
Full Stack Developer
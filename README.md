# 🛍️ ShopEasy - E-commerce Web App

ShopEasy is a modern React + Firebase based E-commerce application where users can browse products, add items to cart, and place orders with authentication.

---

## 🚀 Features

- 🔐 User Authentication (Email + Google Login)
- 🛒 Add to Cart (Firebase based)
- ➕ Increase / ➖ Decrease Quantity
- 🧾 Checkout System
- 📦 Order History
- 👤 User Dropdown Navbar (Profile + Logout)
- 🔥 Firebase Firestore Integration
- 📱 Responsive UI with Tailwind CSS

---

## 🛠️ Tech Stack

- React (Vite)
- React Router DOM
- Tailwind CSS
- Firebase Authentication
- Firebase Firestore

---

## 📂 Project Structure

src/
│
├── components/
│   ├── Navbar.jsx
│   ├── ProductCard.jsx
│   └── Footer.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── Signup.jsx
│   ├── Bag.jsx
│   ├── Checkout.jsx
│   └── Orders.jsx
│
├── context/
│   └── CartContext.jsx
│
├── firebase.js
├── App.jsx
└── main.jsx

---

## 🔥 Firebase Setup

1. Go to Firebase Console
2. Create a project
3. Enable:
   - Authentication → Email/Password + Google
   - Firestore Database

4. Add config in firebase.js:

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

---

## 🔐 Firestore Rules

rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {

    match /users/{userId}/cart/{cartId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }

    match /users/{userId}/orders/{orderId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}

---

## ⚙️ Installation

git clone https://github.com/your-username/shopeasy.git
cd shopeasy
npm install
npm run dev

---

## 🧪 Usage

1. Signup / Login  
2. Browse products  
3. Add to cart  
4. Go to Bag  
5. Checkout  
6. Place order  
7. View orders  

---

## 🎯 Future Improvements

- Payment Integration (Razorpay / Stripe)
- Order Tracking
- Product Reviews
- Notifications
- Admin Dashboard

---

## 👨‍💻 Author

Arjun Malik

---

## 📄 License

This project is open-source and free to use.
# 🌮 Tacos Beldi - Backend API

A professional, secure, and scalable backend system for a restaurant management platform. Built with **Node.js**, **Express**, and **MongoDB**, featuring full integration with **Cloudinary** for menu image management.

---

## 🌟 Key Features

* **🔐 Secure Admin Auth:** JWT-based authentication for administrative tasks.
* **🍔 Menu Management:** Full CRUD (Create, Read, Update, Delete) for meals.
* **🖼️ Cloud Storage:** Automatic image upload, resizing, and deletion via **Cloudinary**.
* **📦 Order Processing:** Complete system to receive and manage customer orders.
* **✅ Data Validation:** Robust request validation using **Joi** schemas.

---

## 🛠️ Technical Stack

| Technology | Purpose |
| :--- | :--- |
| **Node.js** | Server-side runtime |
| **Express.js** | Web framework for APIs |
| **MongoDB** | NoSQL Database for flexible data storage |
| **Mongoose** | Object Data Modeling (ODM) |
| **JWT** | Secure authentication tokens |
| **Cloudinary** | Cloud-based image management |
| **Multer** | Middleware for handling multipart/form-data |

---

## 🚀 Getting Started

### 1. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/nordinkamal2580/backend-restaurant.git
cd backend-restaurant
npm install
```
# 2. Environment Setup
Create a .env file in the root directory and fill in your credentials:

#Server Config
PORT=5000
MONGO_URI=your_mongodb_uri

#Authentication
JWT_SECRET=your_jwt_secret_key
ADMIN_EMAIL=admin@tacosbeldi.com
ADMIN_PASSWORD_HASH=your_hashed_password

#Cloudinary Config
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# 3. Start the Server

#Production mode
```bash
npm start

# 🔌API Documentation
🔑 Authentication
|Method||Endpoint||Description||Auth Required|
| :--- | :--- |
|POST|| /api/auth/login||Login and receive JWT token||No|

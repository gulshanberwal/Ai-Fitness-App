# AI Fitness App - Backend

Backend API for the **AI Fitness App**, built with **Node.js**, **Express.js**, and **MongoDB**. This server handles user authentication, profile management, AI-powered fitness recommendations, workout & diet plans, chat history, image uploads, and secure API communication.

---

## Features

- User Authentication (JWT + Cookies)
- User Profile Management
- AI Workout Plan Generation
- AI Diet Plan Generation
- AI Chat Assistant (Google Gemini)
- Chat History Storage
- Image Upload Support (ImageKit)
- MongoDB Database Integration
- Rate Limiting for API Protection
- Secure Password Hashing with bcrypt

---

## Tech Stack

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (jsonwebtoken)
- bcryptjs
- Cookie Parser

### AI
- Google Gemini API

### File Storage
- ImageKit

### Security
- Express Rate Limit
- CORS
- dotenv

---

## Project Structure

```
backend/
│
├── src/
│   ├── config/
│   ├── controllers/
│   ├── db/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   └── app.js
│
├── server.js
├── package.json
└── .env
```

---

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/gulshanberwal/Ai-Fitness-App.git
```

### 2. Move into the project

```bash
cd Ai-Fitness-App
```

### 3. Install dependencies

```bash
npm install
```

### 4. Create a `.env` file

Create a `.env` file in the project root and add the following variables:

```env
PORT=3000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

FRONTEND_URL=http://localhost:5173

GEMINI_API_KEY=your_google_gemini_api_key

IMAGEKIT_PUBLIC_KEY=your_imagekit_public_key
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
IMAGEKIT_URL_ENDPOINT=your_imagekit_url_endpoint

NODE_ENV=development

EMAIL_USER=your_email
EMAIL_PASSWORD=your_email_password
```

> Replace all placeholder values with your own credentials.

---

## Running the Server

Development

```bash
npm run dev
```

The server will start at

```
http://localhost:3000
```

---

## API Modules

- Authentication
- User Profile
- AI Chat
- Workout & Diet
- Gemini Integration

---

## Main Dependencies

- express
- mongoose
- jsonwebtoken
- bcryptjs
- cookie-parser
- cors
- dotenv
- @google/genai
- @imagekit/nodejs
- multer
- express-rate-limit
- nodemailer

---

## Environment Requirements

- Node.js 18+
- MongoDB Database
- Google Gemini API Key
- ImageKit Account

---

## Contributing

Contributions are welcome. Feel free to fork the repository, create a feature branch, and submit a pull request.

---

## License

This project is licensed under the ISC License.

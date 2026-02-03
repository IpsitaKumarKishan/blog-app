# Blog-App

A modern, responsive blogging platform where users can create, read, update, and delete blog posts. This project focuses on clean UI/UX and efficient data management.

## 🚀 Features

- **User Authentication**: Secure login and signup functionality.
- **CRUD Operations**: Create, Read, Update, and Delete blog posts.
- **Image Uploads**: Support for featured images in posts.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop views.
- **Rich Text Editor**: Support for formatting content with ease.
- **Search & Filter**: Find blogs by category or title.

## 🛠️ Tech Stack

- **Client:** ejs, Tailwind CSS 
- **Server:** Node.js, Express.js
- **Database:** MongoDB 
- **Authentication:** JSON Web Tokens (JWT) 

## 🏁 Getting Started

### Prerequisites

- Node.js installed on your machine
- A GitHub account
- (Optional) MongoDB Atlas account for the database

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/IpsitaKumarKishan/blog-app.git](https://github.com/IpsitaKumarKishan/blog-app.git)
   cd blog-app

Install dependencies:

# Install backend dependencies
npm install

# Install frontend dependencies (if in a separate folder)
cd client && npm install

# Set up environment variables: 
Create a .env file in the root directory and add your credentials:

- **PORT=5000**
- **MONGO_URI=your_mongodb_connection_string**
- **JWT_SECRET=your_secret_key**

# Run the application:
**From the root directory**
- **npx nodemon app.js**


# Project Structure:
- **├── client/          # Frontend React files**
- **├── server/          # Backend Node/Express files**
- **├── models/          # Database schemas**
- **├── routes/          # API endpoints**
- **└── public/          # Static assets**

# Contributions are welcome!

Fork the Project

1.Create your Feature Branch (git checkout -b feature/AmazingFeature)

2.Commit your Changes (git commit -m 'Add some AmazingFeature')

3.Push to the Branch (git push origin feature/AmazingFeature)

4.Open a Pull Request

# 📄 License
Distributed under the MIT License. See LICENSE for more information.

Developed by Ipsita Kumar Kishan


### How to add this to your project:
1. Create a new file in VS Code called `README.md`.
2. Paste the code above.
3. Save the file.
4. Run these commands in your terminal to push it to GitHub:
   ```bash
   git add README.md
   git commit -m "docs: add project readme"
   git push origin main

# ✍️ EchoBlog

A modern full-stack blogging platform built with **React.js**, **Redux Toolkit**, and **Appwrite**. Users can securely create, edit, publish, and manage blog posts with role-based permissions, rich content management, and a responsive user experience.

---

## 🚀 Features

- **Secure Authentication:** User registration, login, and session management powered by Appwrite.
- **Create & Publish Posts:** Write, edit, publish, and delete blog posts.
- **Rich Text Editor:** Create well-formatted blog content with an intuitive editor.
- **User-Based Permissions:** Authors can manage only their own posts using Appwrite access control.
- **Media Uploads:** Upload and manage featured images through Appwrite Storage.
- **Responsive Design:** Fully responsive interface built with Tailwind CSS.
- **Global State Management:** Efficient state handling using Redux Toolkit.
- **Client-Side Routing:** Seamless navigation with React Router.
- **Reusable Components:** Modular and maintainable component architecture.

---

## 🛠️ Tech Stack

**Frontend:** React.js, Redux Toolkit, React Router, Tailwind CSS.
**Backend (BaaS):** Appwrite Database, Authentication, Storage.
**State Management:** Redux Toolkit.
**Styling:** Tailwind CSS.

---

## ⚙️ Prerequisites

- Node.js (v18 or higher)
- Appwrite Server / Appwrite Cloud
- npm or yarn

## 📂 Project Structure

```
src/
├── app/
├── components/
├── pages/
├── store/
├── appwrite/
├── hooks/
├── conf/
└── assets/
```

---

## 📖 How It Works

1. Register or log in securely.
2. Create a new blog post with a title, content, and featured image.
3. Publish or update posts anytime.
4. View all published blogs on the homepage.
5. Authors can edit or delete only their own posts.
6. Appwrite manages authentication, storage, and database operations securely.

---

## 📌 Future Enhancements

- Blog categories & tags
- Search & filtering
- Comments system
- Like & bookmark posts
- User profiles
- Reading history
---
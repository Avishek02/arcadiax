# 🎮 Gamehub – ArcadiaX

An immersive, futuristic **Game Library SPA** built with React, Firebase, and Tailwind CSS.  
ArcadiaX lets gamers **discover, rate, and support indie developers** through a sleek, vibrant, urban-themed interface.

---

## 🚀 Live Demo
🔗 [https://gamehub-arcadiax.netlify.app](https://gamehub-arcadiax.netlify.app)

---

## 🧠 Purpose
This project was built as an advanced **single-page application (SPA)** for an assignment focused on:
- Firebase authentication and protected routes  
- Responsive UI/UX with TailwindCSS  
- Dynamic JSON-based content loading  
- Clean modular React architecture  

---

## ⚙️ Tech Stack
| Category | Technology |
|-----------|-------------|
| Frontend | React (Vite) |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Routing | React Router DOM |
| Authentication | Firebase Auth (Email + Google Login) |
| Hosting | Netlify |
| Icons | Lucide React |
| Carousel | SwiperJS |

---

## 🔑 Features
✅ **Firebase Auth** — Email/password & Google Sign-in  
✅ **Protected Routes** — Game details page requires login  
✅ **Dynamic JSON Data** — All games rendered from data file  
✅ **Responsive Layout** — Fully mobile, tablet & desktop optimized  
✅ **Newsletter Section** — Styled CTA form for updates  
✅ **User Profile Management** — View & update name, photo  
✅ **Forgot Password** — Email-based reset flow  
✅ **404 Page** — Custom fallback route  
✅ **Framer Motion Animations** — Smooth transitions  
✅ **Dynamic Titles** — Updates per route  
✅ **Glassmorphism UI** — Clean, futuristic look  

---

## 🧩 Pages & Routes
| Route | Description |
|--------|--------------|
| `/` | Homepage (Banner, Popular Games, Newsletter) |
| `/game/:id` | Game Details (Protected) |
| `/community` | Featured Indie Games + Calls to Action |
| `/login` | User Login (Email + Google) |
| `/register` | Registration Page |
| `/forgot-password` | Password reset flow |
| `/my-profile` | User profile overview |
| `/update-profile` | Edit profile info |
| `*` | Custom 404 Not Found |

---

## 🛠️ Environment Variables
Create a `.env.local` file at project root:
```bash
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

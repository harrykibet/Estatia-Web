# 🏡 RealEstate Web App

A high-performance, modular, Firebase-powered real estate web application. This project complements the Android and iOS clients, allowing users to search, list, and manage properties through a responsive and secure web experience.

---

## 🚀 Features

- 🔐 Firebase Authentication / Google Identity Platform (Apple, Google, Email/Password)
- 🔗 Explicit provider linking that preserves the existing Firebase UID
- 🛡️ Public listing discovery remains anonymous; sign-in is optional
- 📄 Property listing with image galleries
- 🔍 Search and filtering
- 📍 Map integration (Google Maps API)git 
- 🏘️ Agent and user dashboards
- 📊 Analytics integration (Firebase / Google)
- 🎨 Modular UI components (React + CSS Modules)
- 🧱 Clean architecture with domain separation
- 🌐 Responsive design (mobile-first)

---

## 📁 Project Structure

```bash
src/
├── App.jsx              # Root application component and route configuration
├── main.jsx             # React DOM bootstrapper
├── assets/              # Static files: images and other media
│   └── images/
├── components/          # Shared UI components and presentational pieces
│   └── ui/
├── lib/                 # Platform integrations and shared runtime services
├── pages/               # Page-level views and route entrypoints
├── services/            # Domain services and feature APIs
├── styles/              # Global and component-specific styles
└── tests/               # Unit and integration tests
```





## Authentication

The web client uses Firebase Authentication / Google Identity Platform for Apple, Google and email/password sign-in. Apple can be explicitly linked to an already authenticated account; accounts are never merged solely by matching email. See [the web identity setup guide](docs/identity/gip-web-sign-in.md).

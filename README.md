# IMW Spaces - Premium Architecture & Interior Portfolio

![IMW Spaces](https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop)

A cutting-edge, high-performance portfolio website designed for a premium architecture and interior design agency. Built with a focus on immersive visuals, smooth animations, and a seamless user experience.

## ✨ Features

- **Immersive Visuals**: High-end dark mode aesthetics with cinematic film grain overlays and glassmorphism elements.
- **Advanced Animations**: Powered by Framer Motion, featuring staggered text reveals, magnetic buttons that pull towards the cursor, and scroll parallax on images.
- **Buttery Smooth Scrolling**: Integrated Lenis smooth scroll for a native, app-like cinematic browsing experience.
- **Dynamic Portfolio**: Masonry grid layout with a custom, fully animated fullscreen lightbox for viewing project galleries.
- **Admin Dashboard**: A secure, Firebase-authenticated control panel to manage projects, upload images (via Cloudinary), and track inbound client leads.
- **Lead Generation**: A beautifully designed contact form with built-in Honeypot spam protection.

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Scroll Hijacking**: Lenis (@studio-freight/react-lenis)
- **Icons**: Lucide React
- **Backend & Database**: Firebase (Auth, Firestore)
- **Image Hosting**: Cloudinary API

## 🚀 Getting Started

### Prerequisites

You will need Node.js (v18 or higher) and npm installed on your machine. You will also need to set up a Firebase project and a Cloudinary account for media storage.

### Environment Variables

Create a `.env.local` file in the root directory and add your Firebase and Cloudinary credentials:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Cloudinary Configuration
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=your_upload_preset
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/MohdArshad-cell/IMW-Spaces.git
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📂 Project Structure

- `src/app/` - Next.js App Router pages and global layouts.
  - `/admin` - Secure dashboard for content management.
  - `/projects/[slug]` - Dynamic project detail pages with galleries.
- `src/components/` - Reusable UI components (Hero, Services, PortfolioGrid, MagneticButton, CustomCursor, etc.)
- `src/lib/` - Configuration files (Firebase setup).

## 🛡️ Security

The contact form implements a hidden Honeypot field. Bots scraping the page will automatically fill this hidden field out, which silently rejects the submission to prevent spam in your database.

---
*Designed & Engineered for maximum impact.*

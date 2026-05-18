# MotionX AI - Motion Transfer Studio

A modern, cinematic AI Motion Transfer web application built with React, Vite, Express, and Magnific AI.

## 🚀 Features
- **Character Upload**: Upload any PNG/JPG/WebP character photo.
- **Reference Motion**: Upload a video (MP4/MOV) to transfer its motion.
- **AI Controls**: Fine-tune motion strength, fidelity, and creativity.
- **Cloud Storage**: Powered by Cloudinary for seamless media handling.
- **Secure API Management**: "Bring your own key" system. Magnific API keys are stored locally in your browser.
- **Cinematic UI**: Futuristic dark mode with glassmorphism and neon accents.
- **Mobile Optimized**: Android-first responsive design with bottom navigation.

## 🛠️ Tech Stack
- **Frontend**: React 19, Vite, Tailwind CSS 4, Framer Motion, Lucide Icons, Sonner.
- **Backend**: Express.js (Node.js) proxy for secure API calls.
- **Storage**: Cloudinary SDK & API.
- **AI**: Magnific AI Video Generation Engine (Custom implementation).

## ⚙️ Setup Instructions

### 1. Cloudinary Integration
1. Go to [Cloudinary](https://cloudinary.com/) and create a free account.
2. Get your **Cloud Name**, **API Key**, and **API Secret**.
3. Create an **Upload Preset** in Cloudinary Settings -> Upload -> Enable "Unsigned Uploads" (recommended for client-side) or use the signed server proxy.
4. Add these values to your environment variables (see below).

### 2. Magnific API Key
1. Get your API key from the Magnific Developer Portal.
2. In the app, go to **Settings** or try to generate a video; you will be prompted to enter your key.
3. This key is stored in your browser's `localStorage` and sent securely through our backend proxy.

### 3. Environment Variables
Create a `.env` file (or set secrets in AI Studio) with the following:
```env
GEMINI_API_KEY="..." # For AI assistance
VITE_CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
VITE_CLOUDINARY_UPLOAD_PRESET="..."
```

## 📦 Deployment
This app is optimized for **Vercel** and **Cloud Run**.

### Deploy to Vercel
1. Connect your GitHub repository to Vercel.
2. Vercel will automatically detect the build settings.
3. Add the environment variables in the Vercel dashboard.
4. Deploy!

### Deploy to GitHub
1. Create a new repository on GitHub.
2. `git remote add origin YOUR_REPO_URL`
3. `git add . && git commit -m "Initial commit"`
4. `git push -u origin main`

## 🎨 UI Reference
Inspired by:
- Runway ML Gen-3 Alpha
- Luma Dream Machine
- Magnific.ai Relight Interface

---
*Built with ❤️ using Google AI Studio Build.*

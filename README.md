# Indraprasth Public School — Modern MERN + Tailwind CSS Website (v3)

## Kya-Kya Fix & Upgrade Kiya Gaya Hai (v3):
1. **Logout ke baad Direct Homepage (`/`) Open**:
   - Manual Logout ya 5-minute inactivity timeout par user seedha **Homepage (`/`)** par redirect hota hai (Login page par nahi).
   - Logout ke baad Homepage ke top-right par ek clean toast notification dikhta hai.
2. **100% Tailwind CSS Modern Redesign**:
   - Purane conflicting CSS files (`Navbar.css`, `NotificationPopup.css`, `styles.css`) hata kar poori website **Tailwind CSS** mein redesign ki gayi hai.
   - Dark-Navy, Royal Blue, Gold accents, Glassmorphism, 3D Tilt Cards, aur fully responsive mobile design.
3. **Critical Bug Fixes**:
   - `backend/.env` pre-configured (pehle 0-byte empty tha jisse MongoDB/JWT crash hota tha).
   - Page refresh (F5) par accidental auto-logout bug fix kar diya gaya hai — ab sirf **tab close karke naya tab kholne** ya **5-minute inactivity** par logout hoga.
   - `Navbar.jsx` mein dropdown outside-click bug aur hash-link smooth scrolling (`/#teachers`, `/#homework`, `/#mandatory-disclosure`, etc.) fix kar diya gaya hai.
   - `api.js` mein login wrong-password 401 par false "session expired" trigger hone ka bug fix kar diya gaya hai.
   - Public Teachers API par teacher ka **Email & Mobile** backend + frontend dono jagah hide rehta hai (sirf logged-in Admin ko dashboard mein dikhta hai).

---

## Setup Steps (Windows / VS Code)

### Step 1: Backend Setup
```bash
cd school-website-mern/backend
npm install
```
`backend/.env` file check karein (MongoDB local ya Atlas URI aur Cloudinary keys add karein):
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/indraprasth_school
JWT_SECRET=indraprasth_school_jwt_secret_2026
FRONTEND_URL=http://localhost:5173
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```
Seed data insert karein (Admin, Teachers, Fees, Gallery, Homework, Notice):
```bash
npm run seed
npm run dev
```

### Step 2: Frontend Setup (Tailwind CSS + Vite)
Naya terminal open karein:
```bash
cd school-website-mern/frontend
npm install
npm run dev
```

### Default Login Credentials (Seeded):
- **Admin**: `admin@school.com` / `admin123`
- **Teacher**: `rahul@school.com` / `teacher123` (ya `priya@school.com`, `vivek@school.com`, `jyoti@school.com`)

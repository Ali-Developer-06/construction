# 🏗️ Construction Adjudicators - Professional Website

![Construction Adjudicators](https://img.shields.io/badge/Construction-Adjudicators-152543?style=for-the-badge&logo=react&logoColor=white)
![Next.js](https://img.shields.io/badge/Next.js-14-black?style=for-the-badge&logo=next.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10-0055FF?style=for-the-badge&logo=framer&logoColor=white)

> A modern, professional website for construction adjudication services with advanced animations and interactive features.

## 🌟 Live Demo
🔗 **Website URL:** `https://constructionadjudicators.com` *(Coming Soon)*

## 📱 Screenshots

| Homepage | Adjudicator Page | Nominate Page |
|----------|-----------------|---------------|
| ![Homepage](screenshots/homepage.png) | ![Adjudicator](screenshots/adjudicator.png) | ![Nominate](screenshots/nominate.png) |

## ✨ Key Features

### 🎨 **Modern UI/UX**
- **Glass Morphism Effects** throughout the website
- **Custom Cursor** with hover effects
- **Smooth Animations** using Framer Motion
- **Responsive Design** for all devices
- **Professional Color Scheme** (#152543 + #C9A227)

### 🚀 **Interactive Elements**
- **Scroll-Triggered Animations** (stats counting, reveal effects)
- **Video Modal** with direct playback
- **PDF Integration** with direct download/opening
- **Filterable Blog** with search functionality
- **Animated Navigation** with hover effects

### 📊 **Complete Page Structure**
1. **Homepage** - Modern hero, services, stats, resources
2. **Nominate** - 5-step adjudicator nomination process
3. **Adjudicator** - 14 expert panel members with individual profiles
4. **Blog** - Articles with filtering and search
5. **Contact** - Coming soon

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Next.js** | React Framework | 14 |
| **Tailwind CSS** | Styling | 3.3 |
| **Framer Motion** | Animations | 10 |
| **Lucide React** | Icons | Latest |
| **Three.js** | 3D Effects | Latest |
| **React Hook Form** | Form Handling | Latest |

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/construction-adjudicators.git
cd construction-adjudicators
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Run development server**
```bash
npm run dev
# or
yarn dev
```

4. **Open in browser**
```
http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

## 🎯 Key Components Details

### 🔥 **Navbar.jsx**
- Fixed navigation with scroll effects
- Responsive mobile menu
- Active link indicators
- Professional logo design

### 🎥 **Video Modal Component**
- Click-to-play video functionality
- Fullscreen modal with close button
- Direct video URL integration
- Smooth enter/exit animations

### 📄 **PDF Integration**
- Direct PDF download links
- New tab opening for viewing
- Professional document previews
- Secure file handling

### 👥 **Adjudicator Profiles**
- 14 individual profile pages
- Dynamic routing (`/adjudicator/[id]`)
- Professional qualifications display
- Case experience showcase

## 🎨 Design System

### Colors
```css
Primary:      #152543 (Dark Blue)
Secondary:    #C9A227 (Gold/Amber)
Background:   #FFFFFF
Text:         #1F2937 (Gray-800)
Accent:       #3B82F6 (Blue-500)
```

### Typography
- **Primary Font:** `Inter` (Clean, professional)
- **Headings:** `Montserrat` (Bold, modern)
- **Code Font:** `JetBrains Mono`

### Animations
- **Page Transitions:** 0.5s ease
- **Hover Effects:** Scale, translate, color change
- **Scroll Animations:** UseInView triggers
- **Loading States:** Smooth opacity changes

## 📱 Responsive Breakpoints
```css
sm: 640px    # Mobile
md: 768px    # Tablet
lg: 1024px   # Desktop
xl: 1280px   # Large Desktop
```

## 🔧 Development Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

## 📈 Performance Optimizations

- **Image Optimization:** Next.js Image component
- **Code Splitting:** Dynamic imports
- **Lazy Loading:** Components and images
- **Font Optimization:** Next.js font system
- **SEO Optimization:** Meta tags and schema

## 🔒 Security Features

- **XSS Protection:** React DOM purification
- **CSRF Protection:** API route security
- **Content Security Policy:** Headers configuration
- **Secure Headers:** Helmet integration

## 📝 License

This project is proprietary and confidential. All rights reserved.

## 👥 Team

- **Project Lead:** [Your Name]
- **UI/UX Design:** [Designer Name]
- **Frontend Development:** [Your Name]
- **Backend Development:** [Backend Developer]

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact & Support

For technical support or inquiries:
- **Email:** support@constructionadjudicators.com
- **Phone:** +1 (555) 123-4567
- **Address:** 32 Woodville Road, London EN5 5HA

---

**⭐ If you find this project useful, please give it a star!**

Built with ❤️ using Next.js & Tailwind CSS
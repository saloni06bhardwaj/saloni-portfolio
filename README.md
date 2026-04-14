# 🚀 Saloni Bhardwaj - DevOps Portfolio

A modern, minimalistic, and visually stunning personal portfolio built with React, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🎨 **Dark Theme** with neon cyan/purple accents
- 🌊 **Glassmorphism** design with smooth gradients
- ⚡ **Smooth Animations** using Framer Motion
- 📱 **Fully Responsive** - mobile-first design
- 🎯 **Interactive Skills** with animated progress bars
- 💼 **Project Showcase** with Problem-Solution-Impact format
- 🔥 **Performance Optimized** with Vite

## 🛠️ Tech Stack

- **React 18** - UI Library
- **Vite** - Build Tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **React Icons** - Icon Library

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🎨 Customization

### 1. Update Your Information
Edit `src/data/content.js` to add your:
- Personal details
- Projects
- Skills
- Experience
- Contact information

### 2. Add Your Resume
Place your resume PDF in the `public` folder as `resume.pdf`

### 3. Customize Colors
Edit `tailwind.config.js` to change the color scheme:
```js
colors: {
  primary: '#0ea5e9',    // Cyan
  secondary: '#8b5cf6',  // Purple
  accent: '#10b981',     // Green
}
```

### 4. Update Social Links
In `src/data/content.js`, update:
- GitHub URL
- LinkedIn URL
- Email address

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
# Drag and drop the 'dist' folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Deploy the 'dist' folder
```

## 📂 Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Landing section with typing effect
│   ├── About.jsx         # About section with stats
│   ├── Skills.jsx        # Interactive skills with progress bars
│   ├── Projects.jsx      # Project cards with tech stack
│   ├── Experience.jsx    # Timeline of achievements
│   └── Contact.jsx       # Contact form and social links
├── data/
│   └── content.js        # All portfolio content
├── App.jsx               # Main app component
├── main.jsx              # Entry point
└── index.css             # Global styles
```

## 🎯 Performance Tips

- Images are lazy-loaded
- Animations trigger on scroll (viewport detection)
- Minimal bundle size with tree-shaking
- Optimized fonts from Google Fonts

## 📝 License

MIT License - feel free to use this for your own portfolio!

## 🤝 Contributing

Found a bug or want to add a feature? PRs are welcome!

---

**Built with 💙 by Saloni Bhardwaj**

# Daniel Lepati Portfolio

## 📸 Adding Your Photo
1. Rename your photo to `daniel.jpg`
2. Place it inside the `images/` folder
3. That's it — it will show everywhere automatically!

## 🚀 Deploy to Vercel

### Option 1: Drag & Drop (Easiest)
1. Go to https://vercel.com and sign in with GitHub
2. Click **"Add New → Project"**
3. Drag and drop this entire `daniel-portfolio` folder
4. Click **Deploy** — done! Live in ~60 seconds ✅

### Option 2: GitHub (Recommended for updates)
1. Push this folder to a GitHub repo
2. Go to https://vercel.com → **"Add New → Project"**
3. Import your GitHub repo
4. Vercel auto-detects it as a static site
5. Click **Deploy** ✅

### Option 3: Vercel CLI
```bash
npm install -g vercel
cd daniel-portfolio
vercel
```
Follow the prompts — it deploys automatically!

## 📂 File Structure
```
daniel-portfolio/
├── index.html          ← Homepage
├── css/style.css       ← All styles
├── js/main.js          ← All animations & interactions
├── images/
│   └── daniel.jpg      ← YOUR PHOTO (add this!)
├── pages/
│   ├── about.html      ← About page
│   ├── projects.html   ← Projects page
│   └── contact.html    ← Contact page
└── vercel.json         ← Vercel config
```

## ✏️ Customizing
- Edit `index.html` to update your hero text, stats, and projects
- Edit `pages/about.html` to update certifications and bio
- Edit `pages/projects.html` to add/remove projects
- Edit `pages/contact.html` for contact info

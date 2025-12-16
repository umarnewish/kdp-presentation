# KDP Presentation - Global Raqamli Strategiya

## 🌐 Online Hosting Options

### Option 1: GitHub Pages (FREE - Recommended)

1. **Create a GitHub account** (if you don't have one): https://github.com

2. **Create a new repository:**
   - Click "New" repository
   - Name it: `kdp-presentation`
   - Make it Public
   - Don't initialize with README

3. **Upload your files:**
   ```bash
   cd /home/umar/Desktop/kdp_presentation
   git init
   git add .
   git commit -m "Initial presentation"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/kdp-presentation.git
   git push -u origin main
   ```

4. **Enable GitHub Pages:**
   - Go to repository Settings
   - Click "Pages" in sidebar
   - Under "Source", select "main" branch
   - Click "Save"
   - Your site will be live at: `https://YOUR_USERNAME.github.io/kdp-presentation/`

### Option 2: Netlify (FREE - Easiest)

1. **Visit:** https://www.netlify.com
2. **Sign up** with GitHub or email
3. **Drag and drop** your `kdp_presentation` folder to Netlify
4. **Get instant URL** like: `https://your-site-name.netlify.app`

### Option 3: Vercel (FREE)

1. **Visit:** https://vercel.com
2. **Sign up** with GitHub
3. **Import project** or drag & drop folder
4. **Get URL** like: `https://your-project.vercel.app`

### Option 4: Surge.sh (FREE - Terminal)

```bash
# Install surge
npm install -g surge

# Deploy
cd /home/umar/Desktop/kdp_presentation
surge
```

Your site will be at: `https://your-subdomain.surge.sh`

## 📱 Share Your Presentation

Once hosted, you can:
- Share the URL with anyone
- Access from any device
- No installation needed
- Works on mobile, tablet, desktop

## 🔧 Files Included

- `index.html` - Main presentation
- `style.css` - Styling
- `script.js` - Navigation & PDF download
- `text.txt` - Original content

## ✨ Features

- 27 slides with full content
- Keyboard navigation (← →)
- PDF download (fixed)
- Mobile swipe support
- Minimalistic design
# kdp-presentation

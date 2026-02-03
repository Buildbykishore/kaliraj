# Kaliraj – Personal Portfolio

A professional, responsive portfolio for an aspiring Software Developer. Built with **Next.js**, **React**, **TypeScript**, and **CSS**. No paid services; ready for free hosting on **Vercel** or **GitHub Pages**.

---

## 📂 Project Structure

```
kaliraj06/
├── app/
│   ├── globals.css      # Global styles & theme variables
│   ├── layout.tsx       # Root layout & SEO meta
│   └── page.tsx         # Home page (sections)
├── components/
│   ├── Navbar.tsx       # Fixed top navigation
│   ├── Hero.tsx         # Hero with photo & typing animation
│   ├── About.tsx        # About me
│   ├── Projects.tsx     # Project cards
│   ├── Skills.tsx       # Skills with progress bars
│   ├── Interests.tsx    # Interests list
│   ├── Contact.tsx      # Contact form & social links
│   └── Footer.tsx       # Footer
├── public/
│   └── profile.png      # Your profile photo (hero section)
├── next.config.js
├── package.json
└── README.md
```

---

## 🖼️ How to Replace Your Profile Photo

1. **Prepare your image**  
   Use a clear, professional headshot (e.g. JPG or PNG). Recommended size: **at least 400×400 px**, square or cropped to square.

2. **Replace the file**  
   - Option A: Overwrite `public/profile.png` with your new image (keep the name `profile.png`).  
   - Option B: Use a different name (e.g. `profile.jpg`). Then in `components/Hero.tsx`, change:
     ```tsx
     src="/profile.png"
     ```
     to:
     ```tsx
     src="/profile.jpg"
     ```

3. **Rebuild**  
   Run `npm run build` again so the new image is included.

---

## 🚀 Run Locally

```bash
# Install dependencies
npm install

# Development
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## 📤 Deploy for Free

### Option 1: Vercel (recommended)

1. Push this repo to **GitHub**.
2. Go to [vercel.com](https://vercel.com) and sign in with GitHub.
3. Click **Add New** → **Project** and import this repository.
4. Leave build settings as default (Vercel detects Next.js).
5. Click **Deploy**. Your site will get a URL like `https://your-project.vercel.app`.

No `output: 'export'` needed; Vercel runs Next.js as-is.

---

### Option 2: GitHub Pages (static export)

1. **Enable static export**  
   In `next.config.js`, set:
   ```js
   const nextConfig = {
     output: 'export',
     images: { unoptimized: true },
   };
   ```

2. **Set base path** (if repo is `username.github.io/repo-name`)  
   In `next.config.js` add:
   ```js
   basePath: '/repo-name',
   assetPrefix: '/repo-name/',
   ```
   Replace `repo-name` with your repository name.  
   If the site is at `username.github.io` (no repo name in URL), skip this.

3. **Build**
   ```bash
   npm run build
   ```
   Output will be in the `out` folder.

4. **Deploy**  
   - Push the repo to GitHub.  
   - In repo **Settings** → **Pages** → **Source**: choose **GitHub Actions** (or upload the `out` folder via a separate branch / script).  
   - For “GitHub Actions”, you can use a workflow that runs `npm run build` and uploads the contents of `out` to the `gh-pages` branch.  
   - Your site will be at `https://username.github.io` or `https://username.github.io/repo-name`.

---

## ✅ Features

- **Responsive** – Mobile-first, works on all screen sizes  
- **SEO** – Meta title, description, keywords, Open Graph  
- **Accessible** – Semantic HTML, ARIA where needed  
- **No paid services** – Only free hosting and free libraries  
- **Fast** – Next.js with static generation / export

---

## 📄 License

Use and modify as you like for your personal portfolio.

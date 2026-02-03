/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable static export for GitHub Pages deployment (optional)
  // Uncomment the line below if deploying to GitHub Pages:
  // output: 'export',
  images: {
    unoptimized: true, // Required for static export / GitHub Pages
  },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Conditionally apply configuration based on environment
  ...(process.env.NODE_ENV === 'production' ? {
    output: 'export',  // Generate static HTML/CSS/JS files for production
    // Set the base path for GitHub Pages deployment
    basePath: '/mcp-server',
    // This is necessary if you're deploying to GitHub Pages
    images: {
      unoptimized: true, // Required for static export
    },
    // trailing slashes at the end of URLs
    trailingSlash: true,
  } : {
    // Development configuration (no basePath)
    images: {
      unoptimized: true,
    }
  })
};

module.exports = nextConfig;

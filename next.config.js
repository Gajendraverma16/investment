/** @type {import('next').NextConfig} */
const nextConfig = {
  // Keep default .next location — OneDrive exclusion is handled via
  // the .gitignore / OneDrive ignore patterns instead.

  images: {
    domains: ['images.unsplash.com'],
  },
}

module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {

    async redirects() {
        return [
          {
            source: '/about',
            destination: '/',  // Redirect to page.js
            permanent: false,      // Set to true for a 301 redirect or false for a 302 redirect
          },
          {
            source: '/contact',
            destination: '/',  // Redirect to page.js
            permanent: false,
          },
        ];
      },
};

export default nextConfig;

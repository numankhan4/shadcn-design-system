// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
    compiler: {
        styledComponents: true,
    },
    typescript: {
        ignoreBuildErrors: true,
    },
    eslint: {
        ignoreDuringBuilds: true,
    },
    // Enable React compiler for better client component handling
    experimental: {
        optimizePackageImports: ["@c4/reactui"],
        // Use swcMinify if experiencing issues
        swcMinify: true,
    },
};

module.exports = nextConfig;

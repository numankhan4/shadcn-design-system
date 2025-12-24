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
    webpack: (config, { isServer }) => {
        // Handle shiki as an external dependency to avoid bundling issues
        config.externals = {
            ...config.externals,
            'shiki': 'shiki',
            'shiki/bundle/web': 'shiki/bundle/web',
        };
        return config;
    },
};

module.exports = nextConfig;

/** @type {import('next').NextConfig} */
import CompressionPlugin from "compression-webpack-plugin";

const nextConfig = {
    reactStrictMode: true,
    images: { unoptimized: true },
    output: "export",
    webpack: (config, { dev, isServer }) => {
        if (!dev && !isServer) {
            // Add gzip + brotli compression for production build
            config.plugins.push(
                new CompressionPlugin({
                    filename: "[path][base].gz",
                    algorithm: "gzip",
                    test: /\.(js|css|html|svg)$/,
                    threshold: 10240,
                    minRatio: 0.8,
                }),
                new CompressionPlugin({
                    filename: "[path][base].br",
                    algorithm: "brotliCompress",
                    test: /\.(js|css|html|svg)$/,
                    compressionOptions: { level: 11 },
                    threshold: 10240,
                    minRatio: 0.8,
                })
            );
        }
        return config;
    },
};

export default nextConfig;

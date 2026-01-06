import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  reactCompiler: true,
    images: {
        remotePatterns: [
            {
                protocol: 'https',
                hostname: '**', // Tên miền bạn muốn lấy ảnh
                port: '',
                pathname: '/**', // Cho phép lấy mọi ảnh trong trang này
            },
        ],
    },
};

export default nextConfig;

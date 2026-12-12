/** @type {import('next').NextConfig} */
const nextConfig = {
  // Đảm bảo file sổ tay được đóng gói cùng serverless function trên Vercel
  outputFileTracingIncludes: {
    "/api/chat": ["./data/**/*"],
  },
};

export default nextConfig;

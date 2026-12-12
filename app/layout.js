import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const font = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata = {
  title: "Trợ lý onboarding",
  description: "Hỏi đáp về quy định và quy trình của công ty dành cho nhân viên mới.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={font.className}>{children}</body>
    </html>
  );
}

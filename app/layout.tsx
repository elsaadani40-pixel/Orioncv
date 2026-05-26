import type { Metadata } from "next";
import "./globals.css"; // ملف التنسيقات الجديد الذي قمنا باستيراد خطوط جوجل الخارجية بداخله بأمان
import AnalyticsWrapper from "./analytics";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

export const metadata: Metadata = {
  title: "Orion CV - AI Career OS",
  description: "Build professional resumes with AI assistance",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // Next.js 16: تم تنظيف الملف من حزمة next/font المتعارضة والاعتماد بالكامل على خطوط CSS الخارجية المستوردة
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <AnalyticsWrapper />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}

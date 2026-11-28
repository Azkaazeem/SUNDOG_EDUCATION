import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import SmoothScroll from "@/components/SmoothScroll";
import AiAgentWidget from "@/components/AiAgentWidget";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Sundog Education | Master AI, Machine Learning & Big Data",
  description:
    "Hands-on online courses in Artificial Intelligence, Machine Learning, Data Science, Big Data, and Cloud Certifications by Frank Kane.",
  icons: {
    icon: "/favicon.jpg",
    apple: "/favicon.jpg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={jakarta.className}>
        <SmoothScroll />
        <CustomCursor />
        {children}
        <AiAgentWidget />
      </body>
    </html>
  );
}

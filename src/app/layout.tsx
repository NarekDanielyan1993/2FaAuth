import { Toaster } from "@/components/ui/sonner";
import ReactQueryProvider from "@/providers/reactQueryProvider";
import localFont from "next/font/local";
import "./globals.css";

export const sfPro = localFont({
  src: [
    {
      path: "./fonts/SF_Pro_Text_Regular.ttf",
      weight: "400",
    },
    {
      path: "./fonts/SF_Pro_Text_Semibold.ttf",
      weight: "600",
    },
  ],
  variable: "--font-sf-pro",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sfPro.variable}`}>
      <body className={`bg-background-secondary`} suppressHydrationWarning>
        <ReactQueryProvider>{children}</ReactQueryProvider>
        <Toaster />
      </body>
    </html>
  );
}

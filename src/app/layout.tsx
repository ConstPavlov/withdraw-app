import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.scss";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Withdraw | Вывод средств",
  description: "Вывод USDT",
  icons: {
    icon: 'https://img.icons8.com/?size=100&id=h7L7YOvvyyJI&format=png&color=000000'
  }
};

const RootLayout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => (
  <html lang="ru" suppressHydrationWarning>
    <body className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      {children}
    </body>
  </html>
);
export default RootLayout;

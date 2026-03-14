import Header from '@/components/header/header';
import './globals.css';
import { Prompt } from 'next/font/google';
import Footer from '@/components/footer/footer';

const promptFont = Prompt({ subsets: ['latin'], weight: ['400'] });

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={` antialiased ${promptFont.className}`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

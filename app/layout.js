// src/app/layout.js
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CustomCursor from '../components/CustomCursor';
import BackToTopButton from '../components/BackToTopButton';
import './globals.css';

export const metadata = {
  title: 'Construction Adjudicators | Professional Dispute Resolution',
  description: 'Expert construction adjudication services with modern solutions',
  keywords: 'construction adjudication, dispute resolution, construction law, arbitration',
  authors: [{ name: 'Construction Adjudicators' }],
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://www.constructionadjudicators.com',
    title: 'Construction Adjudicators',
    description: 'Professional construction dispute resolution services',
    siteName: 'Construction Adjudicators',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Construction Adjudicators',
    description: 'Professional construction dispute resolution services',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#152543',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth overflow-x-hidden">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body className="relative overflow-x-hidden bg-white text-gray-900 font-sans antialiased">
        {/* Main Content - FIXED */}
        <main className="min-h-screen w-full overflow-x-hidden content-wrapper">
          {children}
        </main>
        
        {/* Navigation - After Content */}
        <Navbar />
        
        {/* Footer */}
        <Footer />
        
        {/* Custom Cursor for entire site */}
        <CustomCursor />
        
        {/* Back to Top Button */}
        <BackToTopButton />
      </body>
    </html>
  );
}
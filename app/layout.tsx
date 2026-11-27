import type { Metadata } from 'next';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/400-italic.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/cormorant-garamond/700.css';
import '@fontsource/cormorant-garamond/600-italic.css';
import '@fontsource/cormorant-garamond/700-italic.css';
import '@fontsource/poppins/600.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/inter/700.css';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  title: {
    default: 'Thissa Ananda Gems',
    template: '%s | Thissa Ananda Gems',
  },
  description:
    'Thissa Ananda Gems is a Sri Lankan gem enterprise specializing in rough gemstones, responsible gem mining, and value addition through expert cutting and polishing.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}

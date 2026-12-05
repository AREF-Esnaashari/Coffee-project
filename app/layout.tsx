import type { Metadata } from 'next';
import { Suspense, type ReactNode } from 'react';
import localFont from 'next/font/local';
import './globals.css';
import { cn } from '@/lib/utils';
import { ProductProvider } from '@/context/product';
import ScrollToTop from './helpers/ScrollToTop';

const manrope = localFont({
  src: [{ path: './fonts/Manrope-Variable.woff2', weight: '200 800', style: 'normal' }],
  display: 'swap',
  variable: '--font-manrope',
});

const playfair = localFont({
  src: [
    { path: './fonts/PlayfairDisplay-Variable.woff2', weight: '400 900', style: 'normal' },
    { path: './fonts/PlayfairDisplay-Italic-Variable.woff2', weight: '400 900', style: 'italic' },
  ],
  display: 'swap',
  variable: '--font-playfair',
});

const bebas = localFont({
  src: [{ path: './fonts/BebasNeue-Regular.woff2', weight: '400', style: 'normal' }],
  display: 'swap',
  variable: '--font-bebas',
});

export const metadata: Metadata = {
  title: {
    default: 'MN Coffee — Specialty coffee, brewed with soul',
    template: '%s — MN Coffee',
  },
  description:
    'Small-batch roasts, slow pours and a warm corner to sit in. Discover the MN Coffee menu, story and where to find us.',
};

const themeScript = `try{const stored=localStorage.getItem('theme');const dark=stored==='dark'||(!stored&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',dark);}catch(e){}`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn('h-full', manrope.variable, playfair.variable, bebas.variable, 'font-sans')}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <ProductProvider>
          <Suspense fallback={null}>
            <ScrollToTop />
          </Suspense>
          {children}
        </ProductProvider>
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: '%s · TalkABA CEU',
    default: 'TalkABA with Nene and Helen | Monthly CEU Events',
  },
  description:
    'Monthly Continuing Education Unit (CEU) events bringing Applied Behavior Analysis to the world. Join our monthly ABA learning series featuring leading international experts.',
  keywords: [
    'ABA',
    'Applied Behavior Analysis',
    'CEU',
    'Continuing Education Unit',
    'BCBA',
    'Behavior Analyst',
    'IBAO',
    'TalkABA',
    'Nigeria',
  ],
  authors: [{ name: 'TalkABA with Nene and Helen' }],
  openGraph: {
    title: {
      template: '%s · TalkABA CEU',
      default: 'TalkABA with Nene and Helen | Monthly CEU Events',
    },
    description:
      'Bringing Applied Behavior Analysis to the World — Monthly CEU Learning Series',
    type: 'website',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'TalkABA CEU — monthly ABA masterclass series',
      },
    ],
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/favicon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased bg-[var(--color-base)] text-[var(--color-inverse)]">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';

import './globals.css';

export const metadata: Metadata = {
  title: 'Flash Sale',
  description: 'Flash sale reservation prototype',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#0f1117] text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}

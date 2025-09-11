import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Diego Fincatto',
  description: 'Projeto de estudos de NextJS no Github Pages',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import './globals.css';

export const metadata = {
  title: 'Gloss by Mia — Premium Nail Art Studio',
  description: 'Luxury nail art for every mood. Acrylics, gels, chrome, 3D art & more. Book your appointment with Mia, your favourite nail artist.',
  keywords: 'nail art, acrylic nails, gel nails, chrome nails, nail salon, teen nail artist, luxury nails, 3D nail art',
  openGraph: {
    title: 'Gloss by Mia — Premium Nail Art Studio',
    description: 'Luxury nail art for every mood.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,700;0,6..96,900;1,6..96,400;1,6..96,700;1,6..96,900&family=DM+Sans:wght@300;400;500;600;700&family=Italiana&display=swap"
          rel="stylesheet"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#0B0B0F" />
      </head>
      <body className="bg-rich-black text-white font-body antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

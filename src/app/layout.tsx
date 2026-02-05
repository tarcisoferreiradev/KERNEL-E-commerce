import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

// Otimização de fontes do Google (Zero CLS)
const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Digital Assets Store',
  description: 'Marketplace premium de produtos digitais para desenvolvedores.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className="antialiased">
      {/* bg-neutral-950: Define o fundo escuro padrão para evitar "flashbang" branco no carregamento.
         text-neutral-100: Define a cor base do texto para leitura confortável.
      */}
      <body className={`${inter.className} bg-neutral-950 text-neutral-100`}>
        {children}
      </body>
    </html>
  );
}
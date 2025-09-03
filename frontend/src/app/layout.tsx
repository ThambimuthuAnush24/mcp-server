import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'MCP Resume & Email Assistant',
  description: 'A frontend for the MCP Resume & Email server',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

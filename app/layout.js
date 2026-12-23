export const metadata = { title: 'Acme Test Site', description: 'Plain Next.js site for testing UVZ plugins' };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ fontFamily: 'system-ui, sans-serif', margin: 0, background: '#f6f7fb', color: '#1b1f2a' }}>
        <header style={{ background: '#1b1f2a', color: '#fff', padding: '18px 24px', fontWeight: 700 }}>Acme Test Site</header>
        <main style={{ maxWidth: 560, margin: '32px auto', padding: '0 16px' }}>{children}</main>
      </body>
    </html>
  );
}

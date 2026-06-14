import './globals.css';

export const metadata = {
  title: 'Contact App',
  description: 'Junior tech test - contact form + contacts list',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* TODO: <Header /> goes here */}
        {children}
        {/* TODO: <Footer /> goes here */}
      </body>
    </html>
  );
}

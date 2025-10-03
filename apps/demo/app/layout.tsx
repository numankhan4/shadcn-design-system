import '@c4/reactui/dist/index.css';
import './globals.css';

export const metadata = {
  title: 'DSM Demo',
  description: 'Demo app for @component4/react-components',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

import './globals.css';

export const metadata = {
  title: 'TradeConnect | Local Skilled Trades',
  description: 'Book HVAC, garage door, plumbing in high-demand areas',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">{children}</body>
    </html>
  );
}

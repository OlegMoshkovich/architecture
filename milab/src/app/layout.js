export const metadata = {
  title: "mi research lab",
  description: "mi research lab",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

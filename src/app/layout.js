import "./globals.css";

export const metadata = {
  title: "KR Customizer",
  description: "Responsive frontend for KR Customizer print-on-demand workflow."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

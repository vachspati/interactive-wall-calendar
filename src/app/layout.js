import "./globals.css";

export const metadata = {
  title: "Interactive Wall Calendar | Elegant Date Range & Notes",
  description:
    "A beautifully crafted interactive wall calendar component with date range selection, integrated notes, holiday markers, and responsive design.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <meta name="theme-color" content="#6366f1" />
      </head>
      <body>{children}</body>
    </html>
  );
}

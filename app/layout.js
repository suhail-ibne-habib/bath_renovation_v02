import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: "Badeværelse København - Eksklusiv Badeværelsesrenovering",
  description: "Få et nyt badeværelse der virker og holder. Vi udfører professionel badeværelsesrenovering i hele København og omegn. Hurtigt og forpligtelsesfrit tilbud.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="da" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Tus 15 | FLOA + CIBELES",
  description: "Preparación de piel, maquillaje y peinado para tu noche de 15.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

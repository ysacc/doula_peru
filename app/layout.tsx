import "./globals.css";

export const metadata = {
  title: "Doula Perú | Acompañamiento prenatal, parto y posparto",
  description:
    "Acompañamiento emocional y físico no médico antes, durante y después del parto.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}

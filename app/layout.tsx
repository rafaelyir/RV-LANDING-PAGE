import type { Metadata } from "next";
import { Cinzel, Lora, Manrope } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  variable: "--font-cinzel",
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  style: ["italic", "normal"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "RV RealEstate | Vende tu vivienda con más claridad, estrategia y acompañamiento",
  description:
    "Marca inmobiliaria digital para propietarios que quieren vender su vivienda con criterio, transparencia y acompañamiento real. Solicita tu diagnóstico de venta.",
  openGraph: {
    title: "RV RealEstate | Vende tu vivienda con más claridad, estrategia y acompañamiento",
    description:
      "Marca inmobiliaria digital para propietarios que quieren vender su vivienda con criterio, transparencia y acompañamiento real. Solicita tu diagnóstico de venta.",
    type: "website",
    locale: "es_ES",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${cinzel.variable} ${manrope.variable} ${lora.variable}`}>
      <body>{children}</body>
    </html>
  );
}

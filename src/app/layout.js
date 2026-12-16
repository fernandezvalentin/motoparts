import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
});

const DESCRIPCION =
  "Inventario y punto de venta para un negocio de repuestos de motos: ventas, stock, proveedores y facturas.";

// URL pública del sitio para las vistas previas de links (LinkedIn, WhatsApp, etc.).
// Vercel define VERCEL_PROJECT_PRODUCTION_URL en cada proyecto; en local se usa localhost.
const URL_SITIO = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(URL_SITIO),
  title: "Moto Parts — Inventario y punto de venta",
  description: DESCRIPCION,
  applicationName: "Moto Parts",
  openGraph: {
    type: "website",
    locale: "es_AR",
    siteName: "Moto Parts",
    title: "Moto Parts — Inventario y punto de venta para repuestos de motos",
    description: DESCRIPCION,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Panel de Moto Parts con ventas del día y alertas de stock" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Moto Parts — Inventario y punto de venta para repuestos de motos",
    description: DESCRIPCION,
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/icon.png",
  },
  appleWebApp: {
    capable: true,
    title: "Moto Parts",
    statusBarStyle: "black-translucent",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1426",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className={`${inter.variable} dark`}>
      <body>{children}</body>
    </html>
  );
}

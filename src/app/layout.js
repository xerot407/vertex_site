import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import BookingDialog from "../components/BookingDialog";

export const metadata = {
  title: {
    default: "Vertex | Software consultancy in Rotterdam",
    template: "%s | Vertex",
  },
  description:
    "Vertex is a team of eleven senior designers and engineers in Rotterdam. We modernise the software your business runs on and ship to production every week.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
        <BookingDialog />
        <Analytics />
      </body>
    </html>
  );
}

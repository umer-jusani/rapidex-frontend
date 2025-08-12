import { Inter } from "next/font/google";
import "./globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "../styles/toast.css";
import ClientLayout from "./authLayout";
import AppProvider from "@/shared/hoc/AppProvider/AppProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Rapidexpress",
  description: "Get, Set, Track, and Deliver with Rapidexpress",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <meta name="grammarly" content="false" />
      <body className={inter.className} style={{ background: "#F5F5F5" }}>
        <AppProvider>
          {children}
        </AppProvider>
      </body>
    </html>
  );
}

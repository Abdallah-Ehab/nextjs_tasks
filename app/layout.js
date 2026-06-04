import NavBar from "@/components/NavBar";
import SessionProviderWrapper from "@/components/SessionProviderWrapper";
import BootstrapClient from "@/components/BootstrapClient";
import "bootstrap/dist/css/bootstrap.min.css";
import "@/styles/globals.css";

export const metadata = {
  title: "Lab 2",
  description: "Next.js + NextAuth + MongoDB",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SessionProviderWrapper>
          <NavBar />
          <div className="container">{children}</div>
          <BootstrapClient />
        </SessionProviderWrapper>
      </body>
    </html>
  );
}

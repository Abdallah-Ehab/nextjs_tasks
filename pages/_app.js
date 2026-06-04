import "bootstrap/dist/css/bootstrap.min.css";
import "../styles/globals.css";
import { SessionProvider } from "next-auth/react";
import NavBar from "@/components/NavBar";
import { useEffect } from "react";

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap.min.js");
  }, []);

  return (
    <SessionProvider session={session}>
      <NavBar />
      <div className="container">
        <Component {...pageProps} />
      </div>
    </SessionProvider>
  );
}

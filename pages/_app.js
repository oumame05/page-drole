// pages/_app.js
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import "../styles/globals.css";
import Navbar from "../components/Navbar";

function MyApp({ Component, pageProps }) {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Vérifier l'authentification
    const checkAuth = () => {
      if (typeof window !== "undefined") {
        const auth = localStorage.getItem("nuit_info_auth");
        const isLoggedIn = auth === "true";
        setIsAuthenticated(isLoggedIn);

        // Si pas connecté et pas sur la page de login, rediriger
        if (!isLoggedIn && router.pathname !== "/login") {
          router.push("/login");
        } else if (isLoggedIn && router.pathname === "/login") {
          router.push("/");
        }
      }
      setIsLoading(false);
    };

    checkAuth();

    // Écouter les changements de route
    const handleRouteChange = (url) => {
      if (typeof window !== "undefined") {
        const auth = localStorage.getItem("nuit_info_auth");
        const isLoggedIn = auth === "true";
        
        if (!isLoggedIn && url !== "/login") {
          router.push("/login");
        }
      }
    };

    router.events.on("routeChangeStart", handleRouteChange);

    // Animation de transition entre pages
    const handleRouteChangeStart = () => {
      if (document.body) {
        document.body.style.opacity = "0.7";
      }
    };

    const handleRouteChangeComplete = () => {
      if (document.body) {
        setTimeout(() => {
          document.body.style.opacity = "1";
        }, 100);
      }
    };

    router.events.on("routeChangeStart", handleRouteChangeStart);
    router.events.on("routeChangeComplete", handleRouteChangeComplete);
    
    return () => {
      router.events.off("routeChangeStart", handleRouteChange);
      router.events.off("routeChangeStart", handleRouteChangeStart);
      router.events.off("routeChangeComplete", handleRouteChangeComplete);
    };
  }, [router]);

  if (isLoading) {
    return (
      <div style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #1b1b3a, #050510)",
        color: "#f5f5f5"
      }}>
        <div style={{ fontSize: "1.5rem" }}>🌙 Chargement...</div>
      </div>
    );
  }

  // Ne pas afficher la navbar sur la page de login
  const showNavbar = router.pathname !== "/login";

  return (
    <>
      {showNavbar && <Navbar />}
      <Component {...pageProps} />
    </>
  );
}

export default MyApp;

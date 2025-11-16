// components/Navbar.js
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/Home.module.css";

export default function Navbar() {
  const [navClicks, setNavClicks] = useState(0);
  const [showSecret, setShowSecret] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // Vérifier l'authentification
    if (typeof window !== "undefined") {
      const auth = localStorage.getItem("nuit_info_auth");
      setIsAuthenticated(auth === "true");
    }
  }, []);


  function handleLogout() {
    if (typeof window !== "undefined") {
      localStorage.removeItem("nuit_info_auth");
      localStorage.removeItem("nuit_info_username");
      router.push("/login");
    }
  }

  useEffect(() => {
    // Easter egg : Konami code
    let konamiCode = [];
    const konamiSequence = [
      "ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight",
      "b", "a"
    ];

    function handleKeyPress(e) {
      konamiCode.push(e.key);
      if (konamiCode.length > konamiSequence.length) {
        konamiCode.shift();
      }
      
      if (konamiCode.length === konamiSequence.length &&
          konamiCode.every((key, i) => key === konamiSequence[i])) {
        setShowSecret(true);
        setTimeout(() => setShowSecret(false), 5000);
        konamiCode = [];
      }
    }

    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  function handleLogoClick(e) {
    e.preventDefault();
    const newCount = navClicks + 1;
    setNavClicks(newCount);
    
    if (newCount === 7) {
      alert("🎉 Bravo ! Tu as trouvé l'easter egg du logo navbar ! 🎉\n\nTu mérites un cookie virtuel 🍪");
      setNavClicks(0);
    }
  }

  const funnyTooltips = {
    "/": "Retour à la case départ (et au café)",
    "/team": "L'équipe qui ne dort jamais (littéralement)",
    "/challenges": "Les défis qui défient la logique"
  };

  return (
    <nav className={styles.navbar}>
      <div className={styles.navLeft}>
        <Link 
          href="/" 
          className={styles.navLogo}
          onClick={handleLogoClick}
          title="Clique 7 fois... si tu oses 😏"
        >
          <span className={styles.logoEmoji}>🌙</span>
          <span className={styles.logoText}>Nuit de l'Info</span>
        </Link>
      </div>
      <div className={styles.navLinks}>
        {isAuthenticated ? (
          <>
            <Link 
              href="/" 
              className={`${styles.navLink} ${router.pathname === "/" ? styles.active : ""}`}
              title={funnyTooltips["/"]}
            >
              Accueil
            </Link>
            <Link 
              href="/team" 
              className={`${styles.navLink} ${router.pathname === "/team" ? styles.active : ""}`}
              title={funnyTooltips["/team"]}
            >
              Équipe
            </Link>
            <Link 
              href="/challenges" 
              className={`${styles.navLink} ${router.pathname === "/challenges" ? styles.active : ""}`}
              title={funnyTooltips["/challenges"]}
            >
              Défis
            </Link>
            <button
              className={`${styles.navLink} ${styles.exitButton}`}
              onClick={handleLogout}
              title="Sortir de cette folie (mais tu reviendras, on le sait 😏)"
              style={{ background: "none", border: "none", cursor: "pointer" }}
            >
              🚪 Exit
            </button>
          </>
        ) : (
          <Link 
            href="/login" 
            className={`${styles.navLink} ${router.pathname === "/login" ? styles.active : ""}`}
            title="Connecte-toi (ou invente tes identifiants) 😄"
          >
            Login
          </Link>
        )}
      </div>
      {showSecret && (
        <div className={styles.secretNotification}>
          🎮 Konami Code activé ! Tu es un vrai geek ! 🎮
        </div>
      )}
    </nav>
  );
}

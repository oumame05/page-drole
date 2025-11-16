// pages/404.js
import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styles from "../styles/Home.module.css";

export default function Custom404() {
  const [shake, setShake] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setShake(true);
    const timer = setTimeout(() => setShake(false), 600);
    return () => clearTimeout(timer);
  }, []);

  const funny404Messages = [
    "Cette page n'existe pas. Comme ton sommeil pendant la Nuit de l'Info.",
    "404 : Page introuvable. Comme la motivation à 3h du matin.",
    "Cette URL est partie en vacances. Elle ne reviendra jamais.",
    "Erreur 404 : La page que tu cherches a été mangée par un bug.",
    "404 : Même Google ne trouve pas cette page. C'est dire."
  ];

  const randomMessage = funny404Messages[Math.floor(Math.random() * funny404Messages.length)];

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <section className={`${styles.card} ${styles.cardSlideIn} ${shake ? styles.shake : ""}`}>
          <div className={styles.error404}>
            <h1 className={styles.errorTitle}>404</h1>
            <p className={styles.errorEmoji}>😵</p>
          </div>
          <h2 className={styles.errorSubtitle}>T'as cassé quelque chose</h2>
          <p className={styles.errorMessage}>
            {randomMessage}
          </p>
          <p className={styles.errorNote}>
            Mais c'est pas grave, on peut faire comme si de rien n'était. 👀
            <br />
            <small style={{ opacity: 0.6 }}>
              (Ou alors tu as juste mal tapé l'URL. Ça arrive aux meilleurs.)
            </small>
          </p>
          <div className={styles.errorActions}>
            <Link href="/" className={styles.buttonLink}>
              <span className={styles.button}>Retourner à la réalité</span>
            </Link>
            <button 
              className={styles.buttonOutline}
              onClick={() => router.back()}
              style={{ marginLeft: "1rem" }}
            >
              Revenir en arrière
            </button>
          </div>
        </section>

        <section className={`${styles.card} ${styles.cardSlideIn}`} style={{ animationDelay: "0.2s" }}>
          <h3 className={styles.cardTitle}>En attendant... 🎲</h3>
          <p>
            Tu peux toujours :
          </p>
          <ul className={styles.errorList}>
            <li>Cliquer 5 fois sur le logo de la navbar (easter egg garanti)</li>
            <li>Essayer le Konami code (↑↑↓↓←→←→BA)</li>
            <li>Relire cette page 404 (elle est quand même bien écrite, non ?)</li>
            <li>Accepter ton sort et retourner à l'accueil</li>
          </ul>
        </section>
      </main>
    </div>
  );
}

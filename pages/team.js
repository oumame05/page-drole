// pages/team.js
import { useState, useEffect } from "react";
import styles from "../styles/Home.module.css";

const members = [
  {
    name: "Le Dev Backend",
    role: "Invocateur de bugs 500",
    level: 42,
    power: "Refactor à 3h du matin",
    status: "En manque de café",
    emoji: "⚙️",
    color: "#ff6b6b",
    quote: "Si ça compile, c'est bon."
  },
  {
    name: "Le Dev Frontend",
    role: "Maquilleur de CSS",
    level: 37,
    power: "Corriger un padding à l'œil nu",
    status: "En guerre avec le responsive",
    emoji: "🎨",
    color: "#4ecdc4",
    quote: "C'est juste un pixel de différence, personne ne verra."
  },
  {
    name: "Le Chef de Projet",
    role: "Jongleur de deadlines",
    level: 50,
    power: "Dire 'on est larges' alors qu'on ne l'est pas",
    status: "Fait semblant de comprendre tout",
    emoji: "📊",
    color: "#ffe66d",
    quote: "On peut ajouter cette feature en 5 minutes, non ?"
  },
  {
    name: "Le Dev Full-Stack",
    role: "Fait tout, dort jamais",
    level: 99,
    power: "Push en prod sans tester",
    status: "Danger public",
    emoji: "🚀",
    color: "#a8e6cf",
    quote: "Ça marche sur ma machine, donc c'est bon."
  }
];

export default function TeamPage() {
  const [hoveredMember, setHoveredMember] = useState(null);
  const [clickCount, setClickCount] = useState(0);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem("nuit_info_username");
      setUserName(savedName || "");
    }
  }, []);

  function handleMemberClick(index) {
    setClickCount(prev => prev + 1);
    if (clickCount === 9) {
      const name = userName || "Cher développeur";
      alert(`🎉 ${name}, tu as cliqué 10 fois sur les membres de l'équipe ! 🎉\n\nTu es officiellement un stalker de développeurs. Félicitations !`);
      setClickCount(0);
    }
  }

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <section className={`${styles.card} ${styles.cardSlideIn}`}>
          <h1 className={styles.pageTitle}>
            {userName ? `Salut ${userName} ! 👋` : "Équipe en PLS 💀"}
          </h1>
          <p className={styles.pageSubtitle}>
            {userName 
              ? `${userName}, voici l'équipe héroïque qui tente de finir ce site avant le lever du soleil.`
              : "Voici l'équipe héroïque qui tente de finir ce site avant le lever du soleil."}
            <br />
            <small style={{ opacity: 0.7 }}>
              (Spoiler : ils n'y arriveront probablement pas, mais ils essaient quand même)
            </small>
          </p>
        </section>

        {members.map((membre, index) => (
          <section 
            key={membre.name} 
            className={`${styles.card} ${styles.cardSlideIn} ${styles.teamCard}`}
            style={{ 
              animationDelay: `${0.1 * (index + 1)}s`,
              borderLeft: `4px solid ${membre.color}`
            }}
            onMouseEnter={() => setHoveredMember(index)}
            onMouseLeave={() => setHoveredMember(null)}
            onClick={() => handleMemberClick(index)}
          >
            <div className={styles.teamHeader}>
              <span className={styles.teamEmoji} style={{ fontSize: "3rem" }}>
                {membre.emoji}
              </span>
              <h2 className={styles.teamName}>{membre.name}</h2>
            </div>
            <div className={styles.teamInfo}>
              <p className={styles.teamRole}>
                <span className={styles.label}>Rôle :</span> {membre.role}
              </p>
              <p className={styles.teamLevel}>
                <span className={styles.label}>Niveau :</span> 
                <span className={styles.levelBar}>
                  <span 
                    className={styles.levelFill} 
                    style={{ 
                      width: `${membre.level}%`,
                      backgroundColor: membre.color
                    }}
                  ></span>
                  <span className={styles.levelText}>{membre.level}</span>
                </span>
              </p>
              <p className={styles.teamPower}>
                <span className={styles.label}>Compétence spéciale :</span> {membre.power}
              </p>
              <p className={styles.teamStatus}>
                <span className={styles.label}>État actuel :</span> {membre.status}
              </p>
              {hoveredMember === index && (
                <p className={styles.teamQuote}>
                  💬 "{membre.quote}"
                </p>
              )}
            </div>
          </section>
        ))}

        <section className={`${styles.card} ${styles.cardSlideIn}`} style={{ animationDelay: "0.5s" }}>
          <h2 className={styles.cardTitle}>Note importante 📝</h2>
          <p>
            {userName 
              ? `${userName}, cette équipe est fictive. Ou pas. On ne sait plus vraiment à 4h du matin.`
              : "Cette équipe est fictive. Ou pas. On ne sait plus vraiment à 4h du matin."}
            <br />
            <small style={{ opacity: 0.6 }}>
              (Si tu reconnais quelqu'un, c'est que tu es dans la même équipe. Bon courage{userName ? ` ${userName}` : ""}.)
            </small>
          </p>
        </section>
      </main>
    </div>
  );
}

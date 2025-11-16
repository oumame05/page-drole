// pages/challenges.js
import { useState, useEffect } from "react";
import styles from "../styles/Home.module.css";

const challenges = [
  {
    title: "Défi Principal : Développement Web/Mobile 🌐",
    description: "Le défi principal de la Nuit de l'Info consiste à développer une application web ou mobile innovante en une seule nuit.",
    items: [
      "Créer une application fonctionnelle et créative",
      "Respecter les contraintes techniques imposées",
      "Implémenter des fonctionnalités originales",
      "Assurer une bonne expérience utilisateur",
      "Gérer le temps efficacement (c'est le plus dur !)"
    ],
    difficulty: "Élevée",
    emoji: "💻",
    tips: "Conseil : Commencez simple, puis ajoutez les fonctionnalités avancées. Un projet qui fonctionne vaut mieux qu'un projet ambitieux qui plante."
  },
  {
    title: "Défi Créativité : Originalité et Innovation 🎨",
    description: "La créativité est un élément clé de la Nuit de l'Info. Il faut se démarquer avec des idées originales.",
    items: [
      "Proposer une solution innovante à un problème réel",
      "Utiliser des technologies modernes et pertinentes",
      "Créer une interface utilisateur attrayante",
      "Ajouter des fonctionnalités qui surprennent",
      "Raconter une histoire à travers votre projet"
    ],
    difficulty: "Moyenne",
    emoji: "✨",
    tips: "Conseil : Parfois, une petite idée bien exécutée vaut mieux qu'une grande idée mal réalisée."
  },
  {
    title: "Défi Technique : Performance et Qualité ⚡",
    description: "Même en une nuit, la qualité du code et les performances comptent.",
    items: [
      "Optimiser les performances de l'application",
      "Gérer les erreurs et les cas limites",
      "Assurer la compatibilité cross-browser",
      "Implémenter des tests basiques",
      "Documenter le code (même minimalement)"
    ],
    difficulty: "Élevée",
    emoji: "🔧",
    tips: "Conseil : Testez régulièrement ! Un bug découvert à 5h du matin est 10 fois plus difficile à corriger."
  },
  {
    title: "Défi Communication : Présentation et Pitch 🎤",
    description: "Savoir présenter son projet est aussi important que le développer.",
    items: [
      "Préparer une présentation claire et concise",
      "Mettre en valeur les points forts du projet",
      "Anticiper les questions du jury",
      "Créer une démo qui fonctionne (crucial !)",
      "Gérer le stress et le manque de sommeil"
    ],
    difficulty: "Moyenne",
    emoji: "📊",
    tips: "Conseil : Préparez votre pitch pendant les pauses. À 7h du matin, votre cerveau ne sera plus très coopératif."
  },
  {
    title: "Défi Survie : Gestion du Temps et de l'Équipe ⏰",
    description: "La Nuit de l'Info est aussi un défi humain et organisationnel.",
    items: [
      "Répartir les tâches efficacement dans l'équipe",
      "Gérer les priorités et les deadlines",
      "Maintenir la motivation jusqu'au bout",
      "Gérer le stress et la fatigue",
      "S'assurer que tout le monde mange et boit (surtout du café)"
    ],
    difficulty: "Très Élevée",
    emoji: "☕",
    tips: "Conseil : Faites des pauses régulières. Un développeur épuisé code moins bien qu'un développeur reposé (même s'il dort debout)."
  },
  {
    title: "Défi Bonus : Easter Eggs et Fonctionnalités Cachées 🎁",
    description: "Les petits détails qui font la différence et qui amusent le jury.",
    items: [
      "Ajouter des easter eggs créatifs",
      "Implémenter des interactions surprises",
      "Créer des animations ludiques",
      "Ajouter de l'humour dans l'interface",
      "Faire en sorte que l'utilisateur sourit"
    ],
    difficulty: "Variable",
    emoji: "🎯",
    tips: "Conseil : Les easter eggs doivent être amusants mais ne pas casser l'expérience principale. Subtilité est le mot-clé."
  }
];

export default function ChallengesPage() {
  const [expandedChallenge, setExpandedChallenge] = useState(null);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem("nuit_info_username");
      setUserName(savedName || "");
    }
  }, []);

  function toggleChallenge(index) {
    setExpandedChallenge(expandedChallenge === index ? null : index);
  }

  return (
    <div className={styles.container}>
      <main className={styles.main}>
        <section className={`${styles.card} ${styles.cardSlideIn}`}>
          <h1 className={styles.pageTitle}>
            {userName ? `Salut ${userName} ! 🎯` : "Défis de la Nuit de l'Info 🎯"}
          </h1>
          <p className={styles.pageSubtitle}>
            {userName 
              ? `${userName}, officiellement c'est sérieux. Officieusement, c'est surtout beaucoup de sueur et de blagues douteuses.`
              : "Officiellement, c'est sérieux. Officieusement, c'est surtout beaucoup de sueur et de blagues douteuses."}
            <br />
            <small style={{ opacity: 0.7 }}>
              (Et beaucoup, beaucoup de café. On ne peut pas insister assez là-dessus.)
            </small>
          </p>
        </section>

        {challenges.map((challenge, index) => (
          <section 
            key={index}
            className={`${styles.card} ${styles.cardSlideIn} ${styles.challengeCard}`}
            style={{ 
              animationDelay: `${0.1 * (index + 1)}s`,
              cursor: "pointer"
            }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            onClick={() => toggleChallenge(index)}
          >
            <div className={styles.challengeHeader}>
              <span className={styles.challengeEmoji} style={{ fontSize: "2.5rem" }}>
                {challenge.emoji}
              </span>
              <div className={styles.challengeTitleWrapper}>
                <h2 className={styles.challengeTitle}>{challenge.title}</h2>
                <span className={styles.challengeDifficulty}>
                  Difficulté : {challenge.difficulty}
                </span>
              </div>
            </div>
            <p className={styles.challengeDescription}>{challenge.description}</p>
            
            {expandedChallenge === index && (
              <div className={styles.challengeDetails}>
                <h3 className={styles.challengeSubtitle}>Points à aborder :</h3>
                <ul className={styles.challengeList}>
                  {challenge.items.map((item, itemIndex) => (
                    <li 
                      key={itemIndex}
                      className={styles.challengeItem}
                      style={{ animationDelay: `${itemIndex * 0.1}s` }}
                    >
                      {item}
                    </li>
                  ))}
                </ul>
                {challenge.tips && (
                  <div className={styles.challengeTips}>
                    <strong>💡 {challenge.tips}</strong>
                  </div>
                )}
              </div>
            )}
            
            {hoveredIndex === index && (
              <div className={styles.challengeHint}>
                👆 Clique pour {expandedChallenge === index ? "réduire" : "voir les détails"}
              </div>
            )}
          </section>
        ))}

        <section className={`${styles.card} ${styles.cardSlideIn}`} style={{ animationDelay: "0.5s" }}>
          <h2 className={styles.cardTitle}>Bonus Challenge 🎁</h2>
          <p>
            {userName 
              ? `${userName}, trouve tous les easter eggs cachés dans ce site !`
              : "Trouve tous les easter eggs cachés dans ce site !"}
            <br />
            <small style={{ opacity: 0.6 }}>
              Indice : il y en a au moins 3. Peut-être 4. Ou 5. On ne se souvient plus vraiment.
            </small>
          </p>
          <div className={styles.easterEggHint}>
            💡 Astuce{userName ? ` ${userName}` : ""} : Essaie de cliquer sur des éléments qui n'ont pas l'air cliquables.
            Ou tape un code secret sur ton clavier. Ou les deux. Ou aucun. On ne va pas te mâcher le travail.
          </div>
        </section>
      </main>
    </div>
  );
}

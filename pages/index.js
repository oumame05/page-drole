// pages/index.js
import { useState, useEffect, useRef } from "react";
import styles from "../styles/Home.module.css";

export default function Home() {
  // === Sound Effect for Quiz ===

  const laughRef = useRef(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      laughRef.current = new Audio("/child-laughing-90664.mp3");
      laughRef.current.preload = "auto";
    }
  }, []);

  const playLaugh = () => {
    if (!laughRef.current) return;
    laughRef.current.currentTime = 0;
    laughRef.current.play().catch((err) => {
      console.error("Impossible de jouer le son :", err);
    });
  };
  // === END Sound Effect ===

  const [logoClicks, setLogoClicks] = useState(0);
  const [partyMode, setPartyMode] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [showSecretImage, setShowSecretImage] = useState(false);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [currentJoke, setCurrentJoke] = useState("");
  const [bugCount, setBugCount] = useState(0);
  const [showModal, setShowModal] = useState(null); // 'quiz', 'joke', 'bug', 'stats'
  const [showNameModal, setShowNameModal] = useState(false);
  const [tempName, setTempName] = useState("");
  const [hasName, setHasName] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    // Vérifier si l'utilisateur a déjà un nom, sinon demander
    if (typeof window !== "undefined") {
      const savedName = localStorage.getItem("nuit_info_username");
      setHasName(!!savedName);
      setUserName(savedName || "");
      if (!savedName) {
        // Attendre un peu pour que la page se charge, puis demander le nom
        setTimeout(() => {
          setShowNameModal(true);
        }, 1000);
      }
    }
  }, []);

  // Écouter les changements de nom dans localStorage
  useEffect(() => {
    if (typeof window !== "undefined") {
      const interval = setInterval(() => {
        const savedName = localStorage.getItem("nuit_info_username");
        if (savedName !== userName) {
          setUserName(savedName || "");
          setHasName(!!savedName);
        }
      }, 500);

      return () => clearInterval(interval);
    }
  }, [userName]);

  // Fonction pour obtenir le nom de l'utilisateur
  const getUserName = () => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("nuit_info_username") || "Cher développeur";
    }
    return "Cher développeur";
  };

  // Informations sur la Nuit de l'Info
  const nuitInfo = {
    description:
      "La Nuit de l'Info est un événement annuel qui rassemble des étudiants en informatique pour développer des projets innovants en une seule nuit. C'est l'occasion de mettre à l'épreuve ses compétences techniques, sa créativité et sa résistance au manque de sommeil !",
    duration: "Une nuit complète (généralement de 18h à 8h)",
    participants: "Étudiants en informatique de toute la France",
    challenges:
      "Développement web, applications mobiles, défis techniques, créativité",
  };

  // Quiz sur la Nuit de l'Info
  const quizQuestions = [
    {
      question: "Combien de temps dure généralement la Nuit de l'Info ?",
      options: ["4 heures", "Une nuit complète", "2 jours", "Une semaine"],
      correct: 1,
    },
    {
      question: "Quel est le principal objectif de la Nuit de l'Info ?",
      options: [
        "Dormir",
        "Développer des projets innovants",
        "Manger des pizzas",
        "Regarder des films",
      ],
      correct: 1,
    },
    {
      question: "À quelle heure commence généralement l'événement ?",
      options: ["8h du matin", "18h", "Minuit", "14h"],
      correct: 1,
    },
    {
      question:
        "Quel est l'élément essentiel pour survivre à la Nuit de l'Info ?",
      options: ["Un oreiller", "Du café", "Un pyjama", "Des écouteurs"],
      correct: 1,
    },
    {
      question: "Que se passe-t-il généralement à 3h du matin ?",
      options: [
        "Tout fonctionne parfaitement",
        "Les bugs apparaissent",
        "Tout le monde dort",
        "Le projet est fini",
      ],
      correct: 1,
    },
  ];

  // Blagues de développeur
  const devJokes = [
    "Pourquoi les développeurs détestent la nature ? Il y a trop de bugs.",
    "Un développeur entre dans un bar, commande un NULL, et s'évanouit.",
    "Comment appelle-t-on un développeur qui ne code pas ? Un manager.",
    "Pourquoi les développeurs préfèrent le mode sombre ? Parce que la lumière attire les bugs.",
    "Qu'est-ce qu'un développeur fait quand il a froid ? Il ferme les fenêtres.",
    "Pourquoi les développeurs sont-ils mauvais en amour ? Ils ne comprennent pas les exceptions.",
    "Un développeur se réveille et dit : 'J'ai rêvé que je corrigeais un bug !' Puis il se rend compte que c'était vrai.",
    "Comment un développeur nettoie-t-il sa maison ? Il fait un git clean -fd",
    "Pourquoi les développeurs ne peuvent pas faire de blagues ? Parce qu'ils ne comprennent pas les fonctions récursives.",
    "Qu'est-ce qu'un développeur fait quand il a soif ? Il boit un commit.",
  ];

  // Messages de bugs
  const bugMessages = [
    "Erreur 404 : Sommeil introuvable",
    "Stack Overflow : Trop de café dans la pile",
    "NullPointerException : Motivation = null",
    "OutOfMemoryError : Plus de neurones disponibles",
    "SyntaxError : Oubli de fermer les parenthèses (dans la vie)",
    "TypeError : Impossible de convertir 'nuit' en 'jour'",
    "ReferenceError : 'documentation' n'est pas défini",
    "RangeError : Heures de sommeil hors limites",
    "InternalError : Cerveau en surchauffe",
    "NetworkError : Connexion WiFi déconnectée (comme ton cerveau)",
  ];

  useEffect(() => {
    if (showConfetti) {
      const timer = setTimeout(() => setShowConfetti(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showConfetti]);

  function handleLogoClick() {
    const newCount = logoClicks + 1;
    setLogoClicks(newCount);

    if (newCount === 5) {
      setPartyMode(true);
      setShowConfetti(true);
      setShowSecretImage(true);
    }
  }

  function handleQuizAnswer(selectedIndex) {
    // incrémente le score si la réponse est correcte
    if (selectedIndex === quizQuestions[currentQuestion].correct) {
      setQuizScore((prev) => prev + 1);
    }

    // si il reste des questions, passe à la suivante
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion((prev) => prev + 1);
      return;
    }

    // Sinon : c'était la DERNIÈRE question -> jouer le son puis afficher le score
    try {
      if (laughRef && laughRef.current) {
        laughRef.current.currentTime = 0;
        laughRef.current.play().catch((err) => {
          // ignore les erreurs de lecture (ex: blocage navigateur) mais log pour debug
          console.error("Lecture son échouée :", err);
        });
      }
    } catch (err) {
      console.error("Erreur en essayant de jouer le son :", err);
    }

    // delay pour laisser le son/animation se jouer, puis fermer le quiz et montrer le résultat
    setTimeout(() => {
      setShowQuiz(false);
      setCurrentQuestion(0);
      setShowModal(null);
    }, 3000);
  }

  function generateJoke() {
    const randomJoke = devJokes[Math.floor(Math.random() * devJokes.length)];
    setCurrentJoke(randomJoke);
  }

  function generateBug() {
    setBugCount(bugCount + 1);
    const randomBug =
      bugMessages[Math.floor(Math.random() * bugMessages.length)];
    setCurrentJoke(randomBug);
  }

  function resetQuiz() {
    setCurrentQuestion(0);
    setQuizScore(0);
    setShowQuiz(false);
    setShowModal(null);
  }

  function openModal(type) {
    setShowModal(type);
    if (type === "quiz") {
      setShowQuiz(true);
      setCurrentQuestion(0);
      setQuizScore(0);
    } else if (type === "joke") {
      generateJoke();
    } else if (type === "bug") {
      generateBug();
    }
  }

  function closeModal() {
    setShowModal(null);
    setShowQuiz(false);
    setCurrentQuestion(0);
    setQuizScore(0);
  }

  function handleNameSave() {
    const trimmedName = tempName.trim();
    if (trimmedName && typeof window !== "undefined") {
      localStorage.setItem("nuit_info_username", trimmedName);
      setHasName(true);
      setUserName(trimmedName);
      setShowNameModal(false);
      setTempName("");
      // Notification de bienvenue personnalisée
      setShowConfetti(true);
    }
  }

  return (
    <div className={`${styles.container} ${partyMode ? styles.party : ""}`}>
      {showConfetti && <div className={styles.confetti}></div>}
      {showSecretImage && (
        <div
          className={styles.secretImageModal}
          onClick={() => setShowSecretImage(false)}
        >
          <div
            className={styles.secretImageContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className={styles.closeButton}
              onClick={() => setShowSecretImage(false)}
              aria-label="Fermer"
            >
              ×
            </button>
            <div className={styles.secretImageWrapper}>
              <img
                src="/secretImage.png"
                alt="Tkayess Ykhuye"
                className={styles.secretImage}
                onError={(e) => {
                  e.target.src =
                    "https://via.placeholder.com/600x400/ff0080/ffffff?text=Tkayess+Ykhuye";
                }}
              />
            </div>
            <h2 className={styles.secretImageText}>Tkayess Ykhuye</h2>
          </div>
        </div>
      )}

      <header className={styles.header}>
        <div
          className={`${styles.logo} ${logoClicks >= 5 ? styles.logoSpin : ""}`}
          onClick={handleLogoClick}
          title="Clique 5 fois… ou plus 😏"
        >
          🌙
        </div>
        <h1 className={`${styles.title} ${styles.slideIn}`}>
          {userName ? `Salut ${userName} ! 🌙` : "La Nuit de l'Info 🌙"}
        </h1>
        <p className={`${styles.subtitle} ${styles.fadeIn}`}>
          {userName
            ? `${userName}, bienvenue dans l'événement où le code rencontre le chaos, et où le café devient une religion.`
            : "L'événement où le code rencontre le chaos, et où le café devient une religion."}
        </p>
      </header>

      <main className={styles.main}>
        {/* Section Informative */}
        <section className={`${styles.card} ${styles.cardSlideIn}`}>
          <h2 className={styles.cardTitle}>
            {userName
              ? `Salut ${userName} ! 👋`
              : "Qu'est-ce que la Nuit de l'Info ? 📚"}
          </h2>
          <p className={styles.cardDescription}>
            {userName
              ? `${userName}, ${nuitInfo.description.toLowerCase()}`
              : nuitInfo.description}
          </p>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>⏰</span>
              <div>
                <strong>Durée</strong>
                <p>{nuitInfo.duration}</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>👥</span>
              <div>
                <strong>Participants</strong>
                <p>{nuitInfo.participants}</p>
              </div>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}>🎯</span>
              <div>
                <strong>Défis</strong>
                <p>{nuitInfo.challenges}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Barre d'actions avec boutons interactifs */}
        <section
          className={`${styles.card} ${styles.cardSlideIn}`}
          style={{ animationDelay: "0.1s" }}
        >
          <h2 className={styles.cardTitle}>Fonctionnalités Interactives 🎮</h2>
          <p className={styles.cardDescription}>
            Clique sur les boutons ci-dessous pour découvrir des fonctionnalités
            amusantes !
          </p>
          <div className={styles.actionButtons}>
            <button
              className={`${styles.actionButton} ${styles.quizButton}`}
              onClick={() => {
                playLaugh();
                openModal("quiz");
              }}
              title="Teste tes connaissances !"
            >
              🎯 Quiz de la Nuit
            </button>
            <button
              className={`${styles.actionButton} ${styles.jokeButton}`}
              onClick={() => openModal("joke")}
              title="Besoin de rire ?"
            >
              😂 Blague Dev
            </button>
            <button
              className={`${styles.actionButton} ${styles.bugButton}`}
              onClick={() => openModal("bug")}
              title="Génère un bug aléatoire"
            >
              🐛 Simulateur de Bugs
            </button>
            <button
              className={`${styles.actionButton} ${styles.statsButton}`}
              onClick={() => openModal("stats")}
              title="Voir tes statistiques"
            >
              📊 Stats de Survie
            </button>
          </div>
        </section>

        {/* Mode Fiesta */}
        <section
          className={`${styles.card} ${styles.cardSlideIn}`}
          style={{ animationDelay: "0.2s" }}
        >
          <h2 className={styles.cardTitle}>Mode Chaos Visuel 🌈</h2>
          <p>
            Clique sur ce bouton si tu veux que le site devienne{" "}
            <strong className={styles.highlight}>dangereusement vivant</strong>.
          </p>
          <button
            className={`${styles.buttonOutline} ${styles.buttonWiggle}`}
            onClick={() => {
              setPartyMode(!partyMode);
              if (!partyMode) {
                setShowConfetti(true);
              }
            }}
            title="Photosensibles, s'abstenir 😅"
          >
            {partyMode ? "Calmer le site 😌" : "Lancer le mode fiesta 🤪"}
          </button>
        </section>

        {/* Changer le nom */}
        {userName && (
          <section
            className={`${styles.card} ${styles.cardSlideIn}`}
            style={{ animationDelay: "0.3s" }}
          >
            <h2 className={styles.cardTitle}>Salut {userName} ! 👋</h2>
            <p className={styles.cardDescription}>
              Tu t'appelles {userName} ? Tu t'es trompé ? Pas de problème, tu
              peux changer ton nom !
            </p>
            <button
              className={styles.buttonOutline}
              onClick={() => {
                const savedName =
                  typeof window !== "undefined"
                    ? localStorage.getItem("nuit_info_username")
                    : "";
                setTempName(savedName || "");
                setShowNameModal(true);
              }}
            >
              Modifier mon nom ✏️
            </button>
            <p style={{ marginTop: "1rem", fontSize: "0.9rem", opacity: 0.8 }}>
              💡 Ton nom est utilisé partout sur le site pour te personnaliser
              l'expérience !
            </p>
          </section>
        )}
      </main>

      {/* Modal pour demander/changer le nom */}
      {showNameModal && (
        <div
          className={styles.modalOverlay}
          onClick={() => {
            // Si l'utilisateur n'a pas de nom, on ne peut pas fermer le modal
            if (hasName) {
              setShowNameModal(false);
            }
          }}
        >
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            {hasName && (
              <button
                className={styles.modalClose}
                onClick={() => setShowNameModal(false)}
              >
                ×
              </button>
            )}
            <h2 className={styles.modalTitle}>
              {hasName ? "Changer ton nom 👤" : "Comment tu t'appelles ? 👤"}
            </h2>
            <p className={styles.modalDescription}>
              {hasName
                ? "Tu veux changer de nom ? Pas de problème, on est pas regardant ! 😄"
                : "On a besoin de savoir comment t'appeler ! (Tu peux inventer un nom si tu veux, on est pas regardant 😄)"}
            </p>
            <input
              type="text"
              className={styles.nameInput}
              placeholder="Entre ton nom (ou invente-en un)"
              value={tempName}
              onChange={(e) => setTempName(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === "Enter" && tempName.trim()) {
                  handleNameSave();
                }
              }}
              autoFocus
            />
            <div className={styles.modalActions}>
              <button
                className={styles.button}
                onClick={handleNameSave}
                disabled={!tempName.trim()}
              >
                {hasName ? "Sauvegarder ✨" : "C'est parti ! 🚀"}
              </button>
              {hasName && (
                <button
                  className={styles.buttonOutline}
                  onClick={() => setShowNameModal(false)}
                >
                  Annuler
                </button>
              )}
            </div>
            {!hasName && (
              <p
                style={{
                  fontSize: "0.85rem",
                  opacity: 0.7,
                  marginTop: "1rem",
                  textAlign: "center",
                }}
              >
                💡 Tu pourras changer ton nom plus tard si tu t'es trompé !
              </p>
            )}
          </div>
        </div>
      )}

      {/* Modals pour les fonctionnalités */}
      {showModal === "quiz" && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.modalClose} onClick={closeModal}>
              ×
            </button>
            <h2 className={styles.modalTitle}>
              Quiz {currentQuestion + 1}/{quizQuestions.length} 🎯
            </h2>
            <div className={styles.quizProgress}>
              <div
                className={styles.quizProgressBar}
                style={{
                  width: `${
                    ((currentQuestion + 1) / quizQuestions.length) * 100
                  }%`,
                }}
              ></div>
            </div>
            <h3 className={styles.quizQuestion}>
              {quizQuestions[currentQuestion].question}
            </h3>
            <div className={styles.quizOptions}>
              {quizQuestions[currentQuestion].options.map((option, index) => (
                <button
                  key={index}
                  className={styles.quizOption}
                  onClick={() => handleQuizAnswer(index)}
                >
                  {option}
                </button>
              ))}
            </div>
            {currentQuestion === quizQuestions.length - 1 && (
              <div className={styles.quizResult}>
                <p>
                  Score final : {quizScore}/{quizQuestions.length}
                </p>
                <p className={styles.quizFeedback}>
                  {(() => {
                    const name = getUserName();
                    if (quizScore === quizQuestions.length) {
                      return `🎉 Parfait ${name} ! Tu es un expert de la Nuit de l'Info !`;
                    } else if (quizScore >= quizQuestions.length / 2) {
                      return `👍 Pas mal ${name} ! Tu connais bien la Nuit de l'Info !`;
                    } else {
                      return `😅 ${name}, il faut réviser un peu, mais c'est pas grave !`;
                    }
                  })()}
                </p>
                <button className={styles.buttonOutline} onClick={resetQuiz}>
                  Rejouer
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {showModal === "joke" && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.modalClose} onClick={closeModal}>
              ×
            </button>
            <h2 className={styles.modalTitle}>
              {userName
                ? `Blagues Dev pour ${userName} 😂`
                : "Générateur de Blagues Dev 😂"}
            </h2>
            {currentJoke && (
              <div className={styles.jokeDisplay}>
                <p>"{currentJoke}"</p>
                {userName && (
                  <p
                    style={{
                      marginTop: "0.5rem",
                      fontSize: "0.9rem",
                      opacity: 0.8,
                    }}
                  >
                    - Dédicace à {userName} 😄
                  </p>
                )}
              </div>
            )}
            <button className={styles.button} onClick={generateJoke}>
              Générer une Autre Blague
            </button>
          </div>
        </div>
      )}

      {showModal === "bug" && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.modalClose} onClick={closeModal}>
              ×
            </button>
            <h2 className={styles.modalTitle}>
              {userName ? `Bugs de ${userName} 🐛` : "Simulateur de Bugs 🐛"}
            </h2>
            <div className={styles.bugCounter}>
              <span className={styles.bugCount}>
                {userName
                  ? `${userName} a généré : ${bugCount} bugs`
                  : `Bugs générés : ${bugCount}`}
              </span>
            </div>
            {currentJoke && bugCount > 0 && (
              <div className={styles.bugDisplay}>
                <p className={styles.bugMessage}>
                  {userName ? `[${userName}] ${currentJoke}` : currentJoke}
                </p>
              </div>
            )}
            <button className={styles.buttonOutline} onClick={generateBug}>
              Générer un Autre Bug 🐛
            </button>
          </div>
        </div>
      )}

      {showModal === "stats" && (
        <div className={styles.modalOverlay} onClick={closeModal}>
          <div
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            <button className={styles.modalClose} onClick={closeModal}>
              ×
            </button>
            <h2 className={styles.modalTitle}>
              {userName
                ? `Stats de Survie de ${userName} 📊`
                : "Stats de Survie 📊"}
            </h2>
            {userName && (
              <p
                className={styles.modalDescription}
                style={{ marginBottom: "1.5rem" }}
              >
                Voici tes statistiques de survie pendant la Nuit de l'Info,{" "}
                {userName} ! 💪
              </p>
            )}
            <div className={styles.statsGrid}>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>{logoClicks}</div>
                <div className={styles.statLabel}>
                  {userName ? `${userName} a cliqué` : "Clics sur le logo"}
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>{bugCount}</div>
                <div className={styles.statLabel}>
                  {userName ? `Bugs de ${userName}` : "Bugs générés"}
                </div>
              </div>
              <div className={styles.statItem}>
                <div className={styles.statNumber}>
                  {partyMode ? "ON" : "OFF"}
                </div>
                <div className={styles.statLabel}>Mode Fiesta</div>
              </div>
            </div>
            {userName && (
              <p
                style={{
                  marginTop: "1.5rem",
                  textAlign: "center",
                  opacity: 0.8,
                  fontSize: "0.9rem",
                }}
              >
                Continue comme ça {userName} ! Tu es sur la bonne voie ! 🚀
              </p>
            )}
          </div>
        </div>
      )}

      <footer className={`${styles.footer} ${styles.fadeIn}`}>
        <span>
          {userName
            ? `Made avec 💻 + ☕ + 🤯 par ${userName} pendant la Nuit de l'Info.`
            : "Made avec 💻 + ☕ + 🤯 pendant la Nuit de l'Info."}
          <br />
          <small style={{ opacity: 0.6, fontSize: "0.7rem" }}>
            (Aucun développeur n'a été blessé lors de la création de ce site.
            Physiquement du moins.)
          </small>
        </span>
      </footer>
    </div>
  );
}

// pages/login.js
import { useState } from "react";
import { useRouter } from "next/router";
import styles from "../styles/Home.module.css";
import Notification from "../components/Notification";

export default function Login() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const funnyMessages = [
    "Encore un mot de passe oublié ? C'est la Nuit de l'Info, pas un concours de mémoire ! 😅",
    "Tu es sûr que c'est le bon mot de passe ? On dirait que tu as oublié comment tu t'appelles aussi... 🤔",
    "Erreur 401 : Authentification échouée. Aussi appelé 'j'ai oublié mon mot de passe' 😂",
    "Le mot de passe est incorrect. Comme ton code à 3h du matin. 💀",
    "Essaie encore ! La persévérance est la clé... ou alors c'est juste 'password123' 🎯"
  ];

  const funnyPlaceholders = {
    username: [
      "Ton nom de développeur préféré",
      "Pas 'admin', on est sérieux",
      "Ton pseudo GitHub",
      "Pas 'root', c'est trop évident",
      "Ton nom + 'dev' (originalité garantie)"
    ],
    password: [
      "Pas 'password', on te voit",
      "Ton mot de passe le plus sécurisé",
      "Celui que tu utilises partout",
      "Pas '123456', on rigole pas",
      "Celui que tu as oublié 3 fois"
    ]
  };

  function addNotification(message, type = "info") {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
  }

  function removeNotification(id) {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  }

  function handleLogin(e) {
    e.preventDefault();
    setIsLoading(true);

    // Simuler un délai de connexion
    setTimeout(() => {
      setIsLoading(false);

      // Login drôle : accepte presque tout mais avec des messages amusants
      if (!username && !password) {
        addNotification("Tu dois au moins remplir quelque chose... 😅", "warning");
        return;
      }

      if (username.toLowerCase() === "admin" || username.toLowerCase() === "root") {
        addNotification("Trop évident ! Essaie quelque chose de plus créatif 🎨", "warning");
        return;
      }

      if (password.length < 3) {
        addNotification("Un mot de passe de 2 caractères ? Vraiment ? 😂", "warning");
        return;
      }

      // Si on arrive ici, les identifiants sont valides
      // On accepte la connexion (c'est drôle, pas sécurisé !)
      if (typeof window !== "undefined") {
        localStorage.setItem("nuit_info_auth", "true");
        // Ne pas sauvegarder le nom automatiquement, on demandera après
      }
      addNotification("🎉 Connexion réussie ! Bienvenue dans la folie de la Nuit de l'Info ! 🚀", "success");
      setTimeout(() => {
        router.push("/");
      }, 2000);
    }, 1000);
  }

  function getRandomPlaceholder(type) {
    const placeholders = funnyPlaceholders[type];
    return placeholders[Math.floor(Math.random() * placeholders.length)];
  }

  return (
    <div className={styles.loginContainer}>
      {/* Notifications */}
      <div className={styles.notificationsContainer}>
        {notifications.map(notif => (
          <Notification
            key={notif.id}
            message={notif.message}
            type={notif.type}
            onClose={() => removeNotification(notif.id)}
            duration={4000}
          />
        ))}
      </div>

      <div className={styles.loginCard}>
        <div className={styles.loginHeader}>
          <h1 className={styles.loginTitle}>🌙 Connexion à la Nuit de l'Info</h1>
          <p className={styles.loginSubtitle}>
            Entre tes identifiants (ou invente-les, on est pas regardant) 😄
          </p>
        </div>

        <form onSubmit={handleLogin} className={styles.loginForm}>
          <div className={styles.inputGroup}>
            <label htmlFor="username" className={styles.inputLabel}>
              Nom d'utilisateur
            </label>
            <input
              id="username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={getRandomPlaceholder("username")}
              className={styles.loginInput}
              disabled={isLoading}
            />
          </div>

          <div className={styles.inputGroup}>
            <label htmlFor="password" className={styles.inputLabel}>
              Mot de passe
            </label>
            <div className={styles.passwordWrapper}>
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={getRandomPlaceholder("password")}
                className={styles.loginInput}
                disabled={isLoading}
              />
              <button
                type="button"
                className={styles.passwordToggle}
                onClick={() => setShowPassword(!showPassword)}
                title={showPassword ? "Cacher le mot de passe" : "Afficher le mot de passe"}
              >
                {showPassword ? "🙈" : "👁️"}
              </button>
            </div>
          </div>


          <button
            type="submit"
            className={styles.loginButton}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <span className={styles.spinner}></span>
                Connexion en cours...
              </>
            ) : (
              "Se connecter (ou essayer) 🚀"
            )}
          </button>
        </form>

        <div className={styles.loginEasterEgg}>
          <small>
            🔓 Mode développeur activé : Cette page n'est pas sécurisée. Comme ton code à 3h du matin.
          </small>
        </div>
      </div>
    </div>
  );
}


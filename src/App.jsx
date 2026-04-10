import "./App.css";
import UserCard from "./UserCard";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>Exercice JSX - Création d'un composant UserCard</h1>
        <p>
          <strong>Objectif :</strong> Pratiquer la syntaxe JSX en créant un
          composant React simple.
        </p>
      </header>
      <main>
        <section className="instructions">
          <h2>Instructions</h2>
          <p>
            Ouvrez le fichier <code>src/UserCard.jsx</code> et suivez les étapes
            indiquées dans les commentaires (TODO).
          </p>
          <ol>
            <li>
              Déclarez un objet `user` avec les propriétés `firstName`,
              `lastName`, `avatar`, et `isLoggedIn`.
            </li>
            <li>Créez un composant fonctionnel `UserCard`.</li>
            <li>Affichez le nom complet de l'utilisateur.</li>
            <li>Affichez l'avatar de l'utilisateur.</li>
            <li>Affichez le statut de connexion de l'utilisateur.</li>
            <li>Exportez le composant.</li>
          </ol>
        </section>
        <section className="result">
          <h2>Résultat attendu</h2>
          <p>
            Une fois que vous aurez terminé, vous devriez voir la carte
            utilisateur ci-dessous :
          </p>
          <UserCard />{" "}
          {/* Décommentez cette ligne une fois que le composant UserCard est prêt */}
        </section>
      </main>
    </div>
  );
}

export default App;

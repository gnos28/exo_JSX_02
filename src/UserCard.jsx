// src/UserCard.jsx
import avatarImg from "./assets/avatar.png";

const user = {
  firstName: "John",
  lastName: "Doe",
  avatar: avatarImg,
  isLoggedIn: true,
};

const UserCard = () => (
  <>
    {user.firstName} {user.lastName}
    <img src={user.avatar} />
    {user.isLoggedIn ? "En ligne" : "Hors ligne"}
  </>
);

export default UserCard;

// TODO: Étape 1 - Déclarez une constante `user` et assignez-lui un objet.
// L'objet doit avoir les propriétés suivantes :
// - `firstName` (chaîne de caractères)
// - `lastName` (chaîne de caractères)
// - `avatar` (chaîne de caractères, une URL vers une image)
// - `isLoggedIn` (booléen)

// TODO: Étape 2 - Créez un composant fonctionnel nommé `UserCard`.
// Le composant doit retourner du JSX.

// TODO: Étape 3 - Dans le JSX retourné, affichez le nom complet de l'utilisateur.
// Le nom complet doit être au format "Prénom Nom".

// TODO: Étape 4 - Affichez l'avatar de l'utilisateur.
// L'URL de l'avatar se trouve dans la propriété `avatar` de l'objet `user`.

// TODO: Étape 5 - Affichez un message de statut.
// Si `isLoggedIn` est `true`, affichez "En ligne".
// Sinon, affichez "Hors ligne".

// TODO: Étape 6 - Exportez le composant `UserCard` par défaut.

# Exercice: Création d'un composant `UserCard` en JSX

L'objectif de cet exercice est de créer un composant React simple qui affiche les informations d'un utilisateur.

## Instructions

Suivez les étapes ci-dessous directement dans le fichier `src/UserCard.jsx`.

### Étape 1 : Déclarer les données de l'utilisateur
Déclarez une constante `user` et assignez-lui un objet. L'objet doit avoir les propriétés suivantes :
- `firstName` (chaîne de caractères)
- `lastName` (chaîne de caractères)
- `avatar` (chaîne de caractères, une URL vers une image)
- `isLoggedIn` (booléen)

### Étape 2 : Créer le composant
Créez un composant fonctionnel nommé `UserCard`. Le composant doit retourner du JSX.

### Étape 3 : Afficher le nom complet
Dans le JSX retourné, affichez le nom complet de l'utilisateur au format "Prénom Nom".

### Étape 4 : Afficher l'avatar
Affichez l'image de l'utilisateur en utilisant l'URL fournie dans la propriété `avatar` de l'objet `user`.

### Étape 5 : Afficher le statut de connexion
Affichez un message de statut en fonction de la valeur de `isLoggedIn` :
- Si `isLoggedIn` est `true`, affichez "En ligne".
- Sinon, affichez "Hors ligne".

### Étape 6 : Exporter le composant
Exportez le composant `UserCard` par défaut pour qu'il puisse être utilisé dans d'autres parties de l'application.

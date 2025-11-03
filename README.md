# 🧩 Checkpoint Debugging React

## 📘 Description du projet
Ce projet a pour objectif d'utiliser **React Developer Tools** afin de déboguer une application React.  
L’application contient plusieurs composants et utilise des props et du state.

---

## 🐞 Étapes de débogage

### 🔹 Étape 1 : Lancement du projet
- Exécution de `npm install` puis `npm start`
- Le projet s’ouvrait sur `localhost:3000` mais affichait une page blanche.

### 🔹 Étape 2 : Analyse des erreurs
- Utilisation de **React Developer Tools** pour inspecter les composants.
- Erreur détectée dans `App.js` : mauvaise importation du composant `Profile`.
- Erreur dans le chemin de l’image `profile.jpeg` (non trouvée dans `/assets`).

### 🔹 Étape 3 : Corrections effectuées
| Problème | Cause | Solution |
|-----------|--------|----------|
| Page blanche | Mauvais import du composant | Correction de l'import : `import Profile from './components/Profile';` |
| Image non affichée | Mauvais chemin vers `profile.jpeg` | Déplacé l’image vers `src/assets/` et corrigé l’import |
| Composant non exporté | Oubli de `export default Profile;` | Ajout de la ligne à la fin du fichier |

---

## 🧠 Outils utilisés
- **React Developer Tools**
- **VS Code / Termux**
- **npm / Node.js**

---

## ✅ Résultat final
Après corrections :
- Le projet s’exécute sans erreur.
- Tous les composants s’affichent correctement.
- Les props et le state fonctionnent comme prévu.

---

## 🚀 Auteur
Projet corrigé et documenté par *[ton nom ici]* dans le cadre du checkpoint **Debugging React (GoMyCode)**.

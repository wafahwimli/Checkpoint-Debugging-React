// src/App.js
// ==============================================
// Ce fichier est le point d'entrée principal de ton application React.
// Il importe le composant Profile et lui passe un objet utilisateur.
// ==============================================

import React from "react";
import Profile from "./components/Profile"; // ✅ Import du composant Profile
import profile from "./assets/profile.jpeg"; // ✅ Import correct de l'image locale

function App() {
  // ✅ Définition de l'objet utilisateur
  const user = {
    name: "Wafa",
    age: 25,
    image: profile, // ✅ Image importée depuis le dossier assets
  };

  return (
    <div style={{ textAlign: "center", marginTop: "30px" }}>
      <h1>Checkpoint Debugging React</h1>
      {/* ✅ Transmission de l'objet user au composant Profile */}
      <Profile user={user} />
    </div>
  );
}

export default App;

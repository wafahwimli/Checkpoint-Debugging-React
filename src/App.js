// src/App.js
import React from "react";
import Profile from "./components/Profile";
import profile from "./assets/profile.jpeg"; // ✅ Import correct d'une image locale

function App() {
  // ✅ Nom des clés corrigé
  const user = {
    name: "Wafa",
    age: 25,
    image: profile, // ✅ Utilise l'import React
  };

  return (
    <div>
      <h1>Checkpoint Debugging React</h1>
      {/* ✅ Prop corrigée (user au lieu de userData) */}
      <Profile user={user} />
    </div>
  );
}

export default App;

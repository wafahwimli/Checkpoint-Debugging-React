// src/components/Profile.js
import React from "react";
import UserCard from "./UserCard";

function Profile({ user }) {
  // ✅ Récupération correcte des données
  const { name, age, image } = user;

  return (
    <div>
      <h2>Profil utilisateur</h2>
      {/* ✅ Transmission correcte des props */}
      <UserCard name={name} age={age} image={image} />
    </div>
  );
}

export default Profile;

// src/components/UserCard.js
import React from "react";

function UserCard({ name, age, image }) {
  return (
    <div
      style={{
        border: "1px solid gray",
        width: "250px",
        padding: "10px",
        borderRadius: "10px",
        textAlign: "center",
      }}
    >
      <h3>{name}</h3>
      <p>Âge : {age}</p>
      {/* ✅ Affichage correct de l’image */}
      <img
        src={image}
        alt="photo de profil"
        width="150"
        style={{ borderRadius: "50%" }}
      />
    </div>
  );
}

export default UserCard;

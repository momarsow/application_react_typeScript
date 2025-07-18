// src/App.tsx

// On importe React et les composants qu'on a créés
import React from "react";
import Salutation from "./components/Salutation";
import Counter from "./components/Counter";

// Composant principal de l’application
function App() {
  return (
    <div>
      {/* Utilisation du composant Salutation avec une prop nom */}
      <Salutation nom="Alice" />

      {/* Affichage du composant Counter */}
      <Counter />
    </div>
  );
}

// On exporte le composant App par défaut
export default App;

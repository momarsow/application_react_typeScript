// src/components/Salutation.tsx

// On importe React pour pouvoir écrire du JSX
import React from "react";

// Déclaration d'une interface pour décrire la structure des props attendues
interface SalutationProps {
  nom: string; // On attend une prop 'nom' de type string
}

// Définition d’un composant fonctionnel React avec les props typées
const Salutation: React.FC<SalutationProps> = ({ nom }) => {
  // On affiche un message avec le nom passé en prop
  return <div>Bonjour, {nom} !</div>;
};

// On exporte ce composant pour pouvoir l’utiliser ailleurs
export default Salutation;

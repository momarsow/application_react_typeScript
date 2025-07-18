// src/components/Counter.tsx

// On importe React et la classe Component
import React, { Component } from "react";

// Interface pour décrire la structure du state
interface CounterState {
  count: number; // Le state contient une seule propriété : count (de type number)
}

// Le composant Counter hérite de React.Component
// Il ne prend pas de props (donc `{}` comme premier argument), et utilise CounterState pour typer le state
class Counter extends Component<{}, CounterState> {
  // Initialisation du state avec count = 0
  state: CounterState = {
    count: 0,
  };

  // Méthode fléchée pour incrémenter le compteur
  increment = () => {
    // On utilise setState pour mettre à jour le state de manière réactive
    this.setState({ count: this.state.count + 1 });
  };

  // Méthode render() obligatoire dans un composant en classe
  render() {
    return (
      <div>
        {/* Affiche la valeur actuelle du compteur */}
        <p>Count: {this.state.count}</p>

        {/* Bouton qui déclenche la méthode increment au clic */}
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// On exporte le composant pour qu’il soit utilisable ailleurs
export default Counter;

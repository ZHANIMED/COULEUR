// Fonction pour générer une couleur aléatoire HEX
function couleurAleatoire() {
  const hex = Math.floor(Math.random() * 16777215).toString(16);
  return "#" + hex.padStart(6, "0");
}

// Récupération des éléments
const carre = document.getElementById("carre");
const bouton = document.getElementById("btn");
const code = document.getElementById("code");



// Quand on clique sur le bouton
bouton.addEventListener("click", () => {
  const couleur = couleurAleatoire();         // Génère une couleur
  carre.style.backgroundColor = couleur;      // Change la couleur du carré
  code.textContent = "Couleur : " + couleur;  // Affiche le code couleur
  console.log("Nouvelle couleur :", couleur); // Affiche dans la console
});
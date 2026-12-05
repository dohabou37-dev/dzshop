// 1. Create the products
const produits = [
    { nom: "Clavier", prix: 3500 },
    { nom: "Souris", prix: 2000 },
    { nom: "Ecran", prix: 25000 },
    { nom: "Casque", prix: 4500 }
];

// 2. Select HTML elements
const recherche = document.getElementById("recherche");
const liste = document.getElementById("liste");
const panierElement = document.getElementById("panier");
const totalElement = document.getElementById("total");

// 3. Display products using map()
function afficherProduits(tableau) {
    liste.innerHTML = tableau.map((produit, index) =>
        `<li>
            ${produit.nom} : ${produit.prix} DZD
            <button onclick="ajouter(${index})">Ajouter</button>
        </li>`
    ).join("");
}

afficherProduits(produits);

// 4. Live search using filter()
recherche.addEventListener("input", function() {
    const resultat = produits.filter(produit =>
        produit.nom.toLowerCase().includes(
            recherche.value.toLowerCase()
        )
    );

    if (resultat.length === 0) {
        liste.innerHTML = "<li>Aucun produit</li>";
    } else {
        afficherProduits(resultat);
    }
});

// 5. Shopping cart using spread
let panier = [];

function ajouter(index) {
    panier = [...panier, produits[index]];

    afficherPanier();
}

// 6. Display cart and calculate total
function afficherPanier() {
    panierElement.innerHTML = panier.map(produit =>
        `<li>${produit.nom} : ${produit.prix} DZD</li>`
    ).join("");

    const total = panier.reduce(
        (somme, produit) => somme + produit.prix, 0
    );

    totalElement.textContent = "Total : " + total + " DZD";
}
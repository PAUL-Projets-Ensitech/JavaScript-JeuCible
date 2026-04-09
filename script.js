// VARIABLES PRINCIPALES
let score = 0;
let tempsRestant = 10; // durée d'une partie en SECONDES
let meilleurScore = Number(localStorage.getItem("meilleurScoreJeuCible") || 0);
let partieEnCours = false;
let intervalDeplacement = null;
let chronometre = null;
let niveauActuel = "Aucun";

// ELEMENTS HTML
const scoreElement = document.getElementById("score");
const chronoElement = document.getElementById("chrono");
const meilleurScoreElement = document.getElementById("meilleur_score");
const niveauActuelElement = document.getElementById("niveau_actuel");
const zoneJeu = document.getElementById("zoneJeu");
const cible = document.getElementById("cible");
const boutonsDifficulte = document.querySelectorAll(".btnDifficulte");

// AFFICHAGE INITIAL AU CHARGEMENT DE LA PAGE
scoreElement.innerHTML = "0";
chronoElement.innerHTML = "10s";
meilleurScoreElement.innerHTML = String(meilleurScore);
niveauActuelElement.innerHTML = niveauActuel;
cible.style.pointerEvents = "none";
cible.style.opacity = "0.5";

// ACTION LORS DU CLIC SUR LA CIBLE
cible.addEventListener("click", function () {
    if (!partieEnCours) {
        return;
    }
    score++;
    scoreElement.innerHTML = String(score);
    // Couleur aléatoire de la cible
    const couleur = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
    cible.style.background = "linear-gradient(45deg, " + couleur + ", #ffffff)";
    cible.style.boxShadow = "0 0 30px " + couleur + ", 0 0 50px " + couleur + " inset";
});

function deplacerCible() {
    const maxX = zoneJeu.clientWidth - cible.clientWidth;
    const maxY = zoneJeu.clientHeight - cible.clientHeight;
    const x = Math.floor(Math.random() * maxX);
    const y = Math.floor(Math.random() * maxY);
    cible.style.left = x + "px";
    cible.style.top = y + "px";
}

function arreterPartie() {
    if (intervalDeplacement !== null) {
        clearInterval(intervalDeplacement);
        intervalDeplacement = null;
    }

    if (chronometre !== null) {
        clearInterval(chronometre);
        chronometre = null;
    }
}

function Partie(niveau) {
    let vitesse = 1000;
    let nomNiveau = "";

    // Choix de la vitesse selon la difficulté
    if (niveau === "facile") {
        vitesse = 3000;
        nomNiveau = "Facile";
    } else if (niveau === "moyen") {
        vitesse = 1000;
        nomNiveau = "Moyen";
    } else if (niveau === "difficile") {
        vitesse = 500;
        nomNiveau = "Difficile";
    } else {
        return;
    }

    // Fin de la partie en cours
    arreterPartie();
    score = 0;
    tempsRestant = 10;
    partieEnCours = true;
    niveauActuel = nomNiveau;

    scoreElement.innerHTML = "0";
    chronoElement.innerHTML = "10s";
    niveauActuelElement.innerHTML = niveauActuel;
    cible.style.pointerEvents = "auto";
    cible.style.opacity = "1";

    deplacerCible();

    // Déplacement automatique de la cible
    intervalDeplacement = setInterval(function () {
        if (partieEnCours) {
            deplacerCible();
        }
    }, vitesse);

    // Compte à rebours
    chronometre = setInterval(function () {
        tempsRestant = tempsRestant - 1;
        if (tempsRestant < 0) {
            tempsRestant = 0;
        }
        chronoElement.innerHTML = String(tempsRestant) + "s";

        if (tempsRestant === 0) {
            partieEnCours = false;
            arreterPartie();

            const ancienMeilleurScore = meilleurScore;
            if (score > meilleurScore) {
                meilleurScore = score;
                localStorage.setItem("meilleurScoreJeuCible", String(meilleurScore));
                meilleurScoreElement.innerHTML = String(meilleurScore);
            }

            cible.style.pointerEvents = "none";
            cible.style.opacity = "0.5";

            alert(
                "Partie terminée !\n" +
                "Niveau : " + niveauActuel + "\n" +
                "Nombre de clics : " + score + "\n" +
                "Meilleur score déjà réalisé : " + ancienMeilleurScore + "\n" +
                "Meilleur score actuel : " + meilleurScore
            );
        }
    }, 1000);
}

// BOUTONS DE DIFFICULTE
boutonsDifficulte.forEach(function (bouton) {
    bouton.addEventListener("click", function () {
        const niveau = bouton.dataset.niveau;
        Partie(niveau);
    });
});
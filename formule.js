// Fonction pour peupler le menu déroulant avec les heures
function remplirFormules() {
    const selectFormule = document.getElementById('Formule');
    const Formule = ['Formule 1', 'Formule 2', 'Formule 3']; // Vous pouvez personnaliser les heures ici

    Formule.forEach(Formule => {
        const option = document.createElement('option');
        option.value = Formule;
        option.text = Formule;
        selectFormule.appendChild(option);
    });
}

// Appel de la fonction au chargement de la page
window.onload = remplirFormules;
 // Fonction pour peupler le menu déroulant avec les heures
 function remplirHeures() {
    const selectHeure = document.getElementById('heure');
    const heures = ['12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00', '20:00']; // Vous pouvez personnaliser les heures ici

    heures.forEach(heure => {
        const option = document.createElement('option');
        option.value = heure;
        option.text = heure;
        selectHeure.appendChild(option);
    });
}

// Appel de la fonction au chargement de la page
window.onload = remplirHeures;



document.getElementById('reservationForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const date = document.getElementById('date').value; 1 
    const heure = document.getElementById('heure').value;

    fetch('verifierDisponibilite.php?date=' + date + '&heure=' + heure)
        .then(response => response.json())
        .then(data => {
            if (data.disponible) {
                // Envoyer le formulaire
                // ...
            } else {
                alert('Ce créneau est déjà réservé.');
            }
        });
});




// Récupération des éléments HTML du DOM
const dateInput = document.getElementById('dateInput');
const currentMonthDiv = document.getElementById('currentMonth');
const fruitsList = document.getElementById('fruitsList');
const vegetablesList = document.getElementById('vegetablesList');
const cerealsList = document.getElementById('cerealsList');

// Tableau des noms de mois en français
const monthNames = [
    'Janvier', 'Février', 'Mars', 'Avril', 'Mai', 'Juin',
    'Juillet', 'Août', 'Septembre', 'Octobre', 'Novembre', 'Décembre'
];

/**
 * Initialise l'application au chargement de la page
 * Définit la date du jour par défaut et affiche les produits de saison
 */
function init() {
    // Créer un objet Date avec la date actuelle
    const today = new Date();
    
    // Formater la date au format YYYY-MM-DD pour l'input de type date
    const formattedDate = today.toISOString().split('T')[0];
    
    // Définir la valeur de l'input avec la date du jour
    dateInput.value = formattedDate;
    
    // Afficher les produits de saison pour le mois en cours
    displaySeasonalProducts(today.getMonth() + 1);
}

/**
 * Affiche les produits de saison pour un mois donné
 * @param {number} month - Le numéro du mois (1-12)
 */
function displaySeasonalProducts(month) {
    // Afficher le nom du mois sélectionné
    currentMonthDiv.textContent = `Produits de saison pour ${monthNames[month - 1]}`;
    
    // Afficher les fruits du mois
    displayCategory(seasonalData.fruits[month], fruitsList, 'fruits');
    
    // Afficher les légumes du mois
    displayCategory(seasonalData.vegetables[month], vegetablesList, 'vegetables');
    
    // Afficher les céréales du mois
    displayCategory(seasonalData.cereals[month], cerealsList, 'cereals');
}

/**
 * Affiche une catégorie de produits (fruits, légumes ou céréales)
 * @param {Array} items - Tableau des produits à afficher
 * @param {HTMLElement} container - L'élément HTML où afficher les produits
 * @param {string} categoryClass - La classe CSS de la catégorie (pour le style)
 */
function displayCategory(items, container, categoryClass) {
    // Vider le contenu précédent du conteneur
    container.innerHTML = '';
    
    // Vérifier si des produits existent pour ce mois
    if (!items || items.length === 0) {
        // Afficher un message si aucun produit n'est disponible
        container.innerHTML = '<div class="empty-message">Aucun produit pour ce mois</div>';
        return;
    }
    
    // Parcourir chaque produit et créer une carte HTML
    items.forEach(item => {
        // Créer l'élément div pour la carte du produit
        const card = document.createElement('div');
        
        // Ajouter les classes CSS appropriées
        card.className = `item-card ${categoryClass}`;
        
        // Définir le contenu HTML de la carte avec l'icône et le nom
        card.innerHTML = `
            <div class="item-icon">${item.icon}</div>
            <div class="item-name">${item.name}</div>
        `;
        
        // Ajouter la carte au conteneur
        container.appendChild(card);
    });
}

/**
 * Gestionnaire d'événement pour le changement de date
 * Se déclenche quand l'utilisateur sélectionne une nouvelle date
 */
dateInput.addEventListener('change', function() {
    // Récupérer la valeur de la date sélectionnée
    const selectedDate = new Date(this.value + 'T00:00:00');
    
    // Extraire le numéro du mois (0-11) et ajouter 1 pour obtenir (1-12)
    const month = selectedDate.getMonth() + 1;
    
    // Afficher les produits de saison pour le mois sélectionné
    displaySeasonalProducts(month);
});

// Lancer l'initialisation quand le DOM est complètement chargé
document.addEventListener('DOMContentLoaded', init);
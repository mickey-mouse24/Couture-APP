function filter(category) {
  const items = document.querySelectorAll('.item');
  items.forEach(item => {
    if (category === 'all' || item.classList.contains(category)) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

function filterGender(gender) {
  console.log("Filtre par genre :", gender);
  const items = document.querySelectorAll('.item');
  items.forEach(item => {
    if (gender === 'all' || item.dataset.gender === gender) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

function filterPrice(priceRange) {
  console.log("Filtre par prix :", priceRange);
  const items = document.querySelectorAll('.item'); // on sélectionne tous les produits

  items.forEach(item => {
    const price = parseFloat(item.dataset.price); // lire le prix numérique dans data-price

    let show = false;
    if (priceRange === 'all') {
      show = true;
    } else if (priceRange === 'low' && price < 10000) {
      show = true;
    } else if (priceRange === 'medium' && price >= 10000 && price <= 20000) {
      show = true;
    } else if (priceRange === 'high' && price > 20000) {
      show = true;
    }

    item.style.display = show ? 'block' : 'none';
  });
}


function filterColor(color) {
  console.log("Filtre par couleur :", color);
  const items = document.querySelectorAll('.item');
  items.forEach(item => {
    if (color === 'all' || item.dataset.color === color) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}

function filterFabric(fabric) {
  console.log("Filtre par tissu :", fabric);
  const items = document.querySelectorAll('.item');
  items.forEach(item => {
    if (fabric === 'all' || item.dataset.fabric === fabric) {
      item.style.display = 'block';
    } else {
      item.style.display = 'none';
    }
  });
}
  // Enregistrement du service worker if ('serviceWorker' in navigator) 

{  navigator.serviceWorker.register('service-worker.js') .then(() => console.log('Service Worker enregistré')) .catch(err => console.error('Erreur SW:', err));
}




// Changer la langue (français, anglais, wolof)

// Ajuster la taille du texte
const body = document.body;
let fontSize = 16;

document.getElementById('increase-font').addEventListener('click', () => {
    fontSize += 2;
    body.style.fontSize = fontSize + 'px';
});

document.getElementById('decrease-font').addEventListener('click', () => {
    fontSize = Math.max(12, fontSize - 2); // Limite minimum
    body.style.fontSize = fontSize + 'px';
});

// Mode sombre / clair
document.getElementById('theme-toggle').addEventListener('click', () => {
    body.classList.toggle('dark-mode');
});

document.getElementById('cart-icon').addEventListener('click', () => {
  alert('Panier ouvert !');
});

// Exemple pour les notifications
document.getElementById('subscribe-notifications').addEventListener('click', () => {
  alert('Notifications activées !');
});

// Exemple d'utilisation de filterPrice
document.getElementById('filter-price-button').addEventListener('click', () => {
  const priceRange = [10000, 20000]; // Exemple de plage de prix
  filterPrice(priceRange);
});

// Adminstrateur  
document.getElementById('push-form').addEventListener('submit', function(e) {
  e.preventDefault();

  const title = document.getElementById('title').value;
  const message = document.getElementById('message').value;

  // Appel au backend pour envoyer la notification
  fetch('/send-notification', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      title: title,
      body: message,
      token: 'LE_TOKEN_DU_CLIENT'  // Idéalement ce token vient de ta base de données
    })
  })
  .then(response => response.text())
  .then(data => {
    alert(data);
  })
  .catch(error => {
    console.error('Erreur :', error);
  });
});

document.getElementById('login-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const password = document.getElementById('password').value;
  if(password === "motdepasseadmin123") {
    window.location.href = "admin.html";
  } else {
    alert("Mot de passe incorrect !");
  }
});
const express = require('express');
const fs = require('fs');
const bodyParser = require('body-parser');

const app = express();
app.use(bodyParser.json());

// Stockage local simple dans un fichier JSON
const STATS_FILE = './stats.json';

// Fonction pour lire les stats existantes
function readStats() {
  if (!fs.existsSync(STATS_FILE)) return {};
  return JSON.parse(fs.readFileSync(STATS_FILE));
}

// Fonction pour écrire les stats mises à jour
function writeStats(stats) {
  fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2));
}

// Endpoint pour recevoir les événements
app.post('/stats', (req, res) => {
  const { event, id } = req.body;
  const stats = readStats();

  if (!stats[id]) {
    stats[id] = { views: 0, clicks: 0 };
  }

  if (event === 'view') {
    stats[id].views++;
  } else if (event === 'click') {
    stats[id].clicks++;
  }

  writeStats(stats);
  res.status(200).send('Statistique enregistrée');
});

// Endpoint pour afficher les stats
app.get('/stats', (req, res) => {
  const stats = readStats();
  res.json(stats);
});

app.listen(3000, () => {
  console.log('Serveur de statistiques démarré sur le port 3000');
});
// Charger les stats et afficher le taux de consultation
fetch('/stats')
  .then(response => response.json())
  .then(stats => {
    for (const id in stats) {
      const item = stats[id];
      const taux = item.views > 0 ? ((item.clicks / item.views) * 100).toFixed(2) : 0;
      console.log(`Élément : ${id} | Vues : ${item.views} | Clics : ${item.clicks} | Taux : ${taux}%`);
    }
  });

// Bouton "Ajouter au panier"
document.querySelectorAll('.add-to-cart').forEach(button => {
  button.addEventListener('click', () => {
    const itemId = button.dataset.id;
    fetch('/add-to-cart', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ id: itemId })
    })
    .then(response => response.json())
    .then(data => {
      alert(`Produit ${itemId} ajouté au panier !`);
    });
  });
});

// Gestion simple du formulaire push notification
document.getElementById('push-form').addEventListener('submit', function(event) {
    event.preventDefault();
    
    const title = document.getElementById('title').value.trim();
    const message = document.getElementById('message').value.trim();
    
    if(title && message) {
      alert(`Notification envoyée :\nTitre : ${title}\nMessage : ${message}`);
      // Ici, tu pourrais envoyer via fetch() ou AJAX au serveur
      this.reset();
    } else {
      alert('Veuillez remplir tous les champs.');
    }
  });
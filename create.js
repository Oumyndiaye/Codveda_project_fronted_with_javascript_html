const API_URL = 'http://localhost:3000/api/stuff';
const form = document.getElementById('item-form');

// Récupérer l'ID si présent dans l'URL (mode édition)
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

if (id) {
  // Mode édition : pré-remplir le formulaire
  fetch(`${API_URL}/${id}`)
    .then(res => res.json())
    .then(item => {
      document.getElementById('title').value = item.title;
      document.getElementById('description').value = item.description;
      document.getElementById('imageUrl').value = item.imageUrl;
      document.getElementById('price').value = item.price;
     // document.getElementById('userId').value = item.userId;
    });
}

// Écouteur de soumission
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    imageUrl: document.getElementById('imageUrl').value,
    price: parseFloat(document.getElementById('price').value),
    //userId: document.getElementById('userId').value,
      userId: crypto.randomUUID() // ou un autre générateur

  };

  // Si id existe => UPDATE (PUT), sinon => CREATE (POST)
  const method = id ? 'PUT' : 'POST';
  const url = id ? `${API_URL}/${id}` : API_URL;

  await fetch(url, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  window.location.href = 'index.html'; // Redirection vers la liste après ajout ou maj
});

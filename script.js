const API_URL = 'http://localhost:3000/api/things'; // adapte selon ton backend

const form = document.getElementById('item-form');
const tableBody = document.querySelector('#items-table tbody');

// Fonction pour récupérer et afficher les articles
async function fetchItems() {
  const res = await fetch(API_URL);
  const items = await res.json();

  tableBody.innerHTML = '';
  items.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item._id}</td>
      <td>${item.title}</td>
      <td>${item.description}</td>
      <td>${item.price} €</td>
      <td><img src="${item.imageUrl}" alt="Image" width="50"></td>
      <td>
        <button class="delete" onclick="deleteItem('${item._id}')">Supprimer</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Fonction pour ajouter un article
form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const data = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    imageUrl: document.getElementById('imageUrl').value,
    price: parseFloat(document.getElementById('price').value),
    userId: document.getElementById('userId').value
  };

  await fetch(API_URL, {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(data)
  });

  form.reset();
  fetchItems();
});

// Fonction pour supprimer un article
async function deleteItem(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchItems();
}

// Charger la liste au démarrage
fetchItems();

const API_URL = 'http://localhost:3000/api/stuff';
const tableBody = document.querySelector('#items-table tbody');

async function fetchItems() {
  const res = await fetch(API_URL);
  const items = await res.json();

  tableBody.innerHTML = '';
  items.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.title}</td>
      <td>${item.price} €</td>
      <td>${item.description}</td>
      <td>
        <a class="btn-view"  href="detail.html?id=${item._id}">Voir</a>
        <button class="delete" onclick="deleteItem('${item._id}')">Supprimer</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

async function deleteItem(id) {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  fetchItems();
}

fetchItems();

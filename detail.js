const API_URL = 'http://localhost:3000/api/stuff';
const detailContainer = document.getElementById('detail-container');

// Récupérer l'ID dans l'URL
const params = new URLSearchParams(window.location.search);
const id = params.get('id');

async function fetchDetail() {
  const res = await fetch(`${API_URL}/${id}`);
  const item = await res.json();

  detailContainer.innerHTML = `
    <img src="${item.imageUrl}" alt="Image"class="detail-image">
    <h1>${item.title}</h1>
    <h2 style="color:#6eb5ff">€ ${item.price} </h2>
    <p>${item.description}</p>

    <a href="create.html?id=${id}" class="btn-update">Modifier</a>
    <a class="btn-delete" onclick="deleteItem('${id}')">Supprimer</a>
  `;
}

// ✅ SUPPRESSION AVEC REDIRECTION
async function deleteItem(id) {
  const confirmDelete = confirm("Voulez-vous vraiment supprimer cet article ?");
  if (!confirmDelete) return;

  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
  window.location.href = 'index.html'; // redirection après suppression
}

fetchDetail();

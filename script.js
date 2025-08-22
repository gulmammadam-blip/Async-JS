const API_URL = "https://northwind.vercel.app/api/suppliers";
const tableBody = document.querySelector("#suppliersTable tbody");

async function fetchData() {
  let response = await fetch(API_URL);
  let data = await response.json();

  data.sort((a, b) => a.id - b.id);

  renderTable(data);
}

function renderTable(data) {
  tableBody.innerHTML = "";
  data.forEach(item => {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.id}</td>
      <td>${item.companyName}</td>
      <td>${item.contactName}</td>
      <td>${item.contactTitle}</td>
      <td><button onclick="deleteRow(${item.id})">Delete</button></td>
    `;

    tableBody.appendChild(row);
  });
}

async function deleteRow(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  fetchData();
}

fetchData();

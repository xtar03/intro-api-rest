const API_URL = "https://68bb0dec84055bce63f1058f.mockapi.io/api/v1/dispositivos_IoT";

// Obtener últimos 10 registros
async function cargarRegistros() {
  const res = await fetch(`${API_URL}?sortBy=date&order=desc`);
  const data = await res.json();

  const ultimos = data.slice(-10).reverse(); // últimos 10
  const tabla = document.getElementById("tablaRegistros");
  tabla.innerHTML = "";

  ultimos.forEach(reg => {
    tabla.innerHTML += `
      <tr>
        <td>${reg.id}</td>
        <td>${reg.name}</td>
        <td>${reg.status}</td>
        <td>${reg.ip}</td>
        <td>${reg.date}</td>
      </tr>
    `;
  });

  // Mostrar último status
  if (data.length > 0) {
    document.getElementById("ultimoStatus").innerHTML =
      `Último estado: <strong>${data[data.length - 1].status}</strong>`;
  }
}

// Polling cada 2 segundos
setInterval(cargarRegistros, 2000);

// Cargar al inicio
cargarRegistros();

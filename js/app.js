const API_URL = "https://68bb0dec84055bce63f1058f.mockapi.io/api/v1/dispositivos_IoT";

// Capturar formulario
document.getElementById("formStatus").addEventListener("submit", async (e) => {
  e.preventDefault();

  const status = document.getElementById("status").value;
  const ip = await getPublicIP(); // obtenemos la IP pública
  const date = new Date().toLocaleString("es-MX", { timeZone: "America/Mexico_City" });

  // Enviar registro
  await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Dispositivo IoT",
      status,
      ip,
      date
    })
  });

  // Recargar registros
  cargarRegistros();
  document.getElementById("formStatus").reset();
});

// Obtener últimos 5 registros
async function cargarRegistros() {
  const res = await fetch(`${API_URL}?sortBy=date&order=desc`);
  const data = await res.json();

  const ultimos = data.slice(-5).reverse(); // últimos 5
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

// Obtener IP pública (Mock: usando API gratuita)
async function getPublicIP() {
  try {
    const res = await fetch("https://api.ipify.org?format=json");
    const data = await res.json();
    return data.ip;
  } catch (e) {
    return "No disponible";
  }
}

// Cargar registros al inicio
cargarRegistros();

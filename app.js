let carrito = [];
let tipoPedido = "local"; // "local" o "domicilio"
let categoriaActiva = "Todas";

const formatoCOP = (valor) => "$" + valor.toLocaleString("es-CO");

// 1. Control del Splash Screen (2.2s)
const splash = document.getElementById("splash-screen");
const cerrarSplash = () => {
  if (!splash) return;
  splash.style.opacity = "0";
  setTimeout(() => splash.classList.add("hidden"), 400);
};
setTimeout(cerrarSplash, 2200);
document.getElementById("btn-saltar-intro")?.addEventListener("click", cerrarSplash);

// 2. Renderizar pestañas de categorías
const navCategorias = document.getElementById("categorias-nav");
const renderCategorias = () => {
  const todas = ["Todas", ...MENU_DATA.map((c) => c.categoria)];
  navCategorias.innerHTML = todas
    .map(
      (cat) =>
        `<button class="cat-pill ${cat === categoriaActiva ? "active" : ""}" data-cat="${cat}">${cat}</button>`
    )
    .join("");

  navCategorias.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      categoriaActiva = btn.dataset.cat;
      renderCategorias();
      renderMenu(document.getElementById("buscador").value);
    });
  });
};

// 3. Renderizar platos filtrados
const contenedorMenu = document.getElementById("menu-contenedor");
const renderMenu = (filtroTexto = "") => {
  const texto = filtroTexto.toLowerCase().trim();
  let html = "";

  MENU_DATA.forEach((grupo) => {
    if (categoriaActiva !== "Todas" && grupo.categoria !== categoriaActiva) return;

    const filtrados = grupo.items.filter(
      (item) =>
        item.nombre.toLowerCase().includes(texto) ||
        item.desc.toLowerCase().includes(texto)
    );

    if (filtrados.length === 0) return;

    html += `<h3 class="section-title">${grupo.categoria}</h3>`;
    filtrados.forEach((item) => {
      html += `
        <article class="dish-card">
          <div class="dish-info">
            <h4>${item.nombre}</h4>
            <p>${item.desc}</p>
            <span class="dish-price">${formatoCOP(item.precio)}</span>
          </div>
          <button class="btn-add" onclick="agregarAlCarrito(${item.id})">+ Agregar</button>
        </article>
      `;
    });
  });

  contenedorMenu.innerHTML =
    html || `<p style="text-align:center;color:#999;padding:24px;">No encontramos platos con ese nombre.</p>`;
};

document.getElementById("buscador").addEventListener("input", (e) => {
  renderMenu(e.target.value);
});

// 4. Lógica del Carrito
const buscarPlato = (id) => {
  for (const grupo of MENU_DATA) {
    const encontrado = grupo.items.find((i) => i.id === id);
    if (encontrado) return encontrado;
  }
  return null;
};

window.agregarAlCarrito = (id) => {
  const existente = carrito.find((item) => item.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    const plato = buscarPlato(id);
    if (plato) carrito.push({ ...plato, cantidad: 1 });
  }
  actualizarUI();
};

window.cambiarCantidad = (id, delta) => {
  const index = carrito.findIndex((i) => i.id === id);
  if (index === -1) return;
  carrito[index].cantidad += delta;
  if (carrito[index].cantidad <= 0) carrito.splice(index, 1);
  actualizarUI();
  renderCarritoModal();
};

const actualizarUI = () => {
  const totalUnidades = carrito.reduce((acc, i) => acc + i.cantidad, 0);
  const totalDinero = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  document.getElementById("cart-count").textContent = totalUnidades;
  document.getElementById("cart-total-fab").textContent = formatoCOP(totalDinero);
  document.getElementById("cart-total-modal").textContent = formatoCOP(totalDinero);

  const fab = document.getElementById("btn-ver-carrito");
  if (totalUnidades > 0) fab.classList.remove("hidden");
  else {
    fab.classList.add("hidden");
    document.getElementById("modal-carrito").classList.add("hidden");
  }
};

// 5. Modal y Selector Local vs Domicilio
const modal = document.getElementById("modal-carrito");
document.getElementById("btn-ver-carrito").addEventListener("click", () => {
  renderCarritoModal();
  modal.classList.remove("hidden");
});
document.getElementById("btn-cerrar-modal").addEventListener("click", () => modal.classList.add("hidden"));

const renderCarritoModal = () => {
  const lista = document.getElementById("lista-carrito");
  lista.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <div>
          <strong>${item.nombre}</strong><br/>
          <small style="color:#aaa">${formatoCOP(item.precio)} c/u</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" onclick="cambiarCantidad(${item.id}, -1)">-</button>
          <span>${item.cantidad}</span>
          <button class="qty-btn" onclick="cambiarCantidad(${item.id}, 1)">+</button>
        </div>
      </div>`
    )
    .join("");
};

document.querySelectorAll(".tipo-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tipo-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    tipoPedido = btn.dataset.tipo;

    const esLocal = tipoPedido === "local";
    document.getElementById("campos-local").classList.toggle("hidden", !esLocal);
    document.getElementById("campos-domicilio").classList.toggle("hidden", esLocal);
    document.getElementById("numero-mesa").required = esLocal;
    document.getElementById("direccion-entrega").required = !esLocal;
  });
});

// 6. Armar mensaje y enrutar a los 2 WhatsApp con respuestas rápidas
document.getElementById("form-pedido").addEventListener("submit", (e) => {
  e.preventDefault();
  if (carrito.length === 0) return;

  const nombre = document.getElementById("cliente-nombre").value.trim();
  const celRaw = document.getElementById("cliente-celular").value.replace(/\D/g, "");
  const celCliente = celRaw.startsWith("57") ? celRaw : `57${celRaw}`;
  const notas = document.getElementById("notas-pedido").value.trim();
  const total = carrito.reduce((acc, i) => acc + i.precio * i.cantidad, 0);

  const detallePlatos = carrito
    .map((i) => `• ${i.cantidad}x ${i.nombre} (${formatoCOP(i.precio * i.cantidad)})`)
    .join("\n");

  let destinoWpp = CONFIG_RESTAURANTE.whatsappLocal;
  let infoEntrega = "";

  if (tipoPedido === "local") {
    const mesa = document.getElementById("numero-mesa").value.trim();
    destinoWpp = CONFIG_RESTAURANTE.whatsappLocal;
    infoEntrega = `🍽️ *Modalidad:* EN EL LOCAL\n🪑 *Mesa:* ${mesa}`;
  } else {
    const dir = document.getElementById("direccion-entrega").value.trim();
    const pago = document.getElementById("metodo-pago").value;
    destinoWpp = CONFIG_RESTAURANTE.whatsappDomicilio;
    infoEntrega = `🛵 *Modalidad:* DOMICILIO\n📍 *Dirección:* ${dir}\n💳 *Pago:* ${pago}`;
  }

  // Enlaces rápidos para que quien atiende responda con 1 toque
  const txtOk = encodeURIComponent(`¡Hola ${nombre}! Tu pedido en *${CONFIG_RESTAURANTE.nombre}* ha sido *CONFIRMADO* y ya entró a preparación.`);
  const txtAgotado = encodeURIComponent(`¡Hola ${nombre}! De *${CONFIG_RESTAURANTE.nombre}*: uno de los platos de tu pedido ya se agotó por hoy. ¿Deseas cambiarlo?`);
  const txtCerrado = encodeURIComponent(`¡Hola ${nombre}! Gracias por escribir a *${CONFIG_RESTAURANTE.nombre}*. En este momento ya cerramos cocina y no estamos tomando más pedidos.`);

   const tituloTipo = tipoPedido === "domicilio"
    ? "🛵 *PEDIDO A DOMICILIO - " + CONFIG_RESTAURANTE.nombre.toUpperCase() + "*"
    : "🍽️ *PEDIDO EN MESA - " + CONFIG_RESTAURANTE.nombre.toUpperCase() + "*";

  const mensaje =
    tituloTipo + "\n\n" +
    `👤 *Cliente:* ${nombre}\n` +
    `📱 *WhatsApp:* +${celCliente}\n` +
    `${infoEntrega}\n\n` +
    `🧾 *DETALLE DEL PEDIDO:*\n${detallePlatos}\n\n` +
    `💰 *TOTAL:* ${formatoCOP(total)}\n` +
    (notas ? `📝 *Notas:* ${notas}\n` : "") +
    `\n━━━━━━━━━━━━━━\n⚡ *RESPUESTA RÁPIDA AL CLIENTE:*\n` +
    "✅ Confirmar:\nhttps://wa." + "me/" + celCliente + "?text=" + txtOk + "\n\n" +
    "❌ Plato agotado:\nhttps://wa." + "me/" + celCliente + "?text=" + txtAgotado + "\n\n" +
    "🔒 Cocina cerrada:\nhttps://wa." + "me/" + celCliente + "?text=" + txtCerrado;

  window.open("https://wa." + "me/" + destinoWpp + "?text=" + encodeURIComponent(mensaje), "_blank");
});




// Inicializar vista
renderCategorias();
renderMenu();
// 7. Detectar número de mesa automático desde el QR (?mesa=X)
const paramsURL = new URLSearchParams(window.location.search);
const mesaQR = paramsURL.get("mesa");
if (mesaQR) {
  const inputMesa = document.getElementById("numero-mesa");
  if (inputMesa) inputMesa.value = "Mesa " + mesaQR;
}



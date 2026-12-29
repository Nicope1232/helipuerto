// app.js - Lógica de Barra El Helipuerto (sin servidor)

// ==================== CONFIGURACIÓN (editar aquí) ====================
// Número de WhatsApp: 54 + código de área + número (sin +, sin espacios, sin 15)
const WHATSAPP_NUMERO = "5493446568421";   // EJEMPLO - cambiá por el número real

// Alias de transferencia (o efectivo en la barra)
const ALIAS = "tahielguardia";                  // EJEMPLO - cambiá por tu alias real

// ==================== ESTADO DEL CARRITO ====================
let carrito = {}; // id -> cantidad

// ==================== REFERENCIAS DOM ====================
const lista = document.getElementById("lista-productos");
const modalEdad = document.getElementById("modal-edad");
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");

const drawer = document.getElementById("drawer-carrito");
const overlay = document.getElementById("overlay");
const btnCarrito = document.getElementById("btn-carrito");
const btnCerrarDrawer = document.getElementById("cerrar-carrito");
const itemsEl = document.getElementById("items-carrito");
const totalEl = document.getElementById("total-carrito");
const contadorEl = document.getElementById("contador-carrito");

const modalCheckout = document.getElementById("modal-checkout");
const formCheckout = document.getElementById("form-checkout");
const btnCheckout = document.getElementById("btn-checkout");
const btnCerrarCheckout = document.getElementById("cerrar-checkout");

// ==================== UTILIDADES ====================
function productoPorId(id) {
  return PRODUCTOS_LISTA.find((p) => p.id === id);
}

function formatearPesos(valor) {
  return valor.toLocaleString("es-AR");
}

// Devuelve la URL de la imagen: si se subió una al panel, usa esa (base64).
// Si no, usa el archivo en imagenes/.
function rutaImagen(p) {
  if (p.imagenDataURL) return p.imagenDataURL;
  return `imagenes/${p.imagen}`;
}

// Lista viva: localStorage si existe, si no productos.js por defecto
let PRODUCTOS_LISTA = cargarProductos();

// ==================== CARRITO ====================
function agregarAlCarrito(id) {
  carrito[id] = (carrito[id] || 0) + 1;
  renderCarrito();
  abrirDrawer();
}

function quitarUno(id) {
  if (!carrito[id]) return;
  carrito[id]--;
  if (carrito[id] <= 0) delete carrito[id];
  renderCarrito();
}

function eliminarDelCarrito(id) {
  delete carrito[id];
  renderCarrito();
}

function totalCantidad() {
  return Object.values(carrito).reduce((a, b) => a + b, 0);
}

function totalMonto() {
  return Object.entries(carrito).reduce((suma, [id, qty]) => {
    const p = productoPorId(id);
    return suma + (p ? p.precio : 0) * qty;
  }, 0);
}

function renderCarrito() {
  contadorEl.textContent = totalCantidad();
  totalEl.textContent = `$${formatearPesos(totalMonto())}`;

  itemsEl.innerHTML = "";
  if (Object.keys(carrito).length === 0) {
    itemsEl.innerHTML = '<p class="items-vacio">El carrito está vacío</p>';
    return;
  }

  Object.entries(carrito).forEach(([id, qty]) => {
    const p = productoPorId(id);
    if (!p) return;

    const div = document.createElement("div");
    div.className = "item-carrito";
    const imgPath = rutaImagen(p);
    div.innerHTML = `
      <img src="${imgPath}" alt="${escapeHtml(p.nombre)}" class="item-img"
           onerror="this.style.display='none';
                    this.parentElement.querySelector('.item-faltante').style.display='flex';">
      <div class="item-faltante" style="display:none">
        <div class="vaso-generico"></div>
        <span>foto no disponible</span>
      </div>
      <div class="item-info">
        <div class="item-nombre">${escapeHtml(p.nombre)}</div>
        <div class="item-precio">$${formatearPesos(p.precio)} x ${qty}</div>
      </div>
      <div class="item-controles">
        <button class="btn-qty" data-id="${id}" data-dir="-">−</button>
        <span class="item-qty">${qty}</span>
        <button class="btn-qty" data-id="${id}" data-dir="+">+</button>
        <button class="btn-eliminar" data-id="${id}">×</button>
      </div>
    `;
    itemsEl.appendChild(div);
  });

  itemsEl.querySelectorAll(".btn-qty").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      if (btn.dataset.dir === "+") agregarAlCarrito(id);
      else quitarUno(id);
    });
  });
  itemsEl.querySelectorAll(".btn-eliminar").forEach((btn) => {
    btn.addEventListener("click", () => eliminarDelCarrito(btn.dataset.id));
  });
}

function abrirDrawer() {
  drawer.classList.add("abierto");
  overlay.classList.add("visible");
}

function cerrarDrawer() {
  drawer.classList.remove("abierto");
  overlay.classList.remove("visible");
}

// ==================== RENDER CARTA ====================
function renderCarta() {
  const porCategoria = {};
  PRODUCTOS_LISTA.forEach((p) => {
    if (!porCategoria[p.categoria]) porCategoria[p.categoria] = [];
    porCategoria[p.categoria].push(p);
  });

  lista.innerHTML = "";

  const COLORES_DEFECTO = {
    "Consumición": "#ef4444",       // rojo vibrante
    Cervezas: "#f59e0b",               // ámbar / amarillo
    "Champagne & Espumantes": "#be185d", // rosa / rojo oscuro
    Combos: "#b45309",                 // naranja oscuro
    Tragos: "#dc2626",                 // rojo
    "Gin Heredero": "#7c3aed",         // púrpura
    "Sin alcohol": "#059669",          // verde
  };

  for (const [categoria, productos] of Object.entries(porCategoria)) {
    const catTitulo = document.createElement("div");
    catTitulo.className = "categoria-titulo";
    catTitulo.textContent = categoria;
    const colorCat = productos[0]?.color || COLORES_DEFECTO[categoria] || "#22d3ee";
    catTitulo.style.setProperty("--color-categoria", colorCat);
    lista.appendChild(catTitulo);

    productos.forEach((p) => {
      const card = document.createElement("article");
      card.className = "producto";
      const colorProd = p.color || COLORES_DEFECTO[categoria] || "#22d3ee";
      card.style.setProperty("--color-categoria", colorProd);
      const imgPath = rutaImagen(p);
      card.innerHTML = `
        <div class="producto-img-wrap">
          <img src="${imgPath}" alt="${escapeHtml(p.nombre)}" class="producto-img"
               onerror="this.style.display='none';
                        this.parentElement.querySelector('.img-faltante').style.display='flex';">
          <div class="img-faltante" style="display:none">
            <div class="vaso-generico"></div>
            <span>foto no disponible</span>
          </div>
        </div>
        <div class="producto-info">
          <span class="producto-categoria">${escapeHtml(categoria)}</span>
          <h3 class="producto-nombre">${escapeHtml(p.nombre)}</h3>
          <p class="producto-descripcion">${escapeHtml(p.descripcion)}</p>
        </div>
        <div class="producto-footer">
          <span class="producto-precio">$${formatearPesos(p.precio)}</span>
          <button class="btn-agregar" data-id="${p.id}">Agregar</button>
        </div>
      `;
      lista.appendChild(card);
    });
  }

  lista.addEventListener("click", (e) => {
    const btn = e.target.closest(".btn-agregar");
    if (btn) agregarAlCarrito(btn.dataset.id);
  });
}

// Escapa HTML básico para evitar inyección desde productos.js
function escapeHtml(texto) {
  if (typeof texto !== "string") return texto;
  return texto
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// ==================== MAYOR DE 18 (antes de ver la carta) ====================
function initEdad() {
  btnSi.addEventListener("click", () => {
    modalEdad.classList.add("oculto");
    setTimeout(() => {
      modalEdad.style.display = "none";
    }, 350);
  });

  btnNo.addEventListener("click", () => {
    const contenido = modalEdad.querySelector(".modal-contenido");
    contenido.innerHTML = `
      <h2>Acceso restringido</h2>
      <p>Esta web contiene bebidas alcohólicas.<br>Debés ser mayor de 18 años para ver la carta.</p>
      <button id="btn-reintentar" class="btn btn-si" style="margin-top:12px">Volver a intentar</button>
    `;
    document.getElementById("btn-reintentar").addEventListener("click", () => location.reload());
  });
}

// ==================== CHECKOUT / WHATSAPP ====================
function armarMensajeWhatsApp() {
  const nombre = document.getElementById("input-nombre").value.trim();
  const telefono = document.getElementById("input-telefono").value.trim();
  const mesa = document.getElementById("input-mesa").value;

  let msg = "Hola, quiero hacer un pedido en *Barra El Helipuerto*.\n\n";
  msg += "*Datos del cliente:*\n";
  msg += `- Nombre: ${escapeHtml(nombre)}\n`;
  msg += `- Teléfono: ${escapeHtml(telefono)}\n`;
  msg += `- Mesa / Retiro: ${escapeHtml(mesa)}\n\n`;

  msg += "*Pedido:*\n";
  Object.entries(carrito).forEach(([id, qty]) => {
    const p = productoPorId(id);
    if (!p) return;
    msg += `- ${escapeHtml(p.nombre)} x${qty} = $${formatearPesos(p.precio * qty)}\n`;
  });
  msg += `\n*Total: $${formatearPesos(totalMonto())} ARS*\n`;

  msg += `\n*Pago:* transferencia al alias *${ALIAS}* o en la barra.\n`;
  msg += `\nNota: el pedido se envía al presionar "Enviar" en WhatsApp.`;

  return msg;
}

function initCheckout() {
  document.getElementById("alias-pago").textContent = ALIAS;

  btnCheckout.addEventListener("click", () => {
    if (totalCantidad() === 0) return;
    mostrarPasoWhatsApp(false);
    modalCheckout.style.display = "flex";
    requestAnimationFrame(() => {
      modalCheckout.classList.remove("oculto");
    });
  });

  btnCerrarCheckout.addEventListener("click", cerrarModalCheckout);

  modalCheckout.addEventListener("click", (e) => {
    if (e.target === modalCheckout) cerrarModalCheckout();
  });

  formCheckout.addEventListener("submit", (e) => {
    e.preventDefault();
    const nombre = document.getElementById("input-nombre").value.trim();
    const telefono = document.getElementById("input-telefono").value.trim();
    const mesa = document.getElementById("input-mesa").value;

    if (!nombre || !telefono || !mesa) {
      alert("Completá nombre, teléfono y mesa/retiro antes de enviar.");
      return;
    }

    const mensaje = armarMensajeWhatsApp();
    const url = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
    window.open(url, "_blank");

    // El carrito se conserva hasta que el cliente confirma que envió el mensaje
    document.getElementById("reabrir-whatsapp").href = url;
    mostrarPasoWhatsApp(true);
  });

  document.getElementById("pedido-enviado").addEventListener("click", () => {
    carrito = {};
    renderCarrito();
    cerrarDrawer();
    cerrarModalCheckout();
    formCheckout.reset();
  });
}

// Alterna el modal entre el formulario y el paso "abrir WhatsApp de nuevo"
function mostrarPasoWhatsApp(mostrar) {
  formCheckout.style.display = mostrar ? "none" : "";
  document.getElementById("paso-whatsapp").style.display = mostrar ? "" : "none";
}

function cerrarModalCheckout() {
  modalCheckout.classList.add("oculto");
  setTimeout(() => {
    modalCheckout.style.display = "none";
  }, 300);
}

// ==================== INICIALIZACIÓN ====================
document.addEventListener("DOMContentLoaded", () => {
  initEdad();              // primero pregunta si es mayor de 18
  PRODUCTOS_LISTA = cargarProductos();
  renderCarta();           // dibuja la carta
  renderCarrito();         // inicializa carrito vacío

  btnCarrito.addEventListener("click", abrirDrawer);
  btnCerrarDrawer.addEventListener("click", cerrarDrawer);
  overlay.addEventListener("click", cerrarDrawer);

  initCheckout();
});

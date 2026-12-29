// productos.js
// Archivo único y fácil de editar con los tragos, precios, nombres de fotos.
// IMPORTANTE: todos los precios son EJEMPLO, no son precios reales.
// Las fotos deben ir en la carpeta imagenes/ con el nombre indicado en "imagen".
// El orden de las categorías en este archivo define el orden en que aparecen en la carta.

const PRODUCTOS = [
  // ---------- Consumición (primera) ----------
  { id: "vodka", nombre: "Vodka", descripcion: "Vaso de vodka con speed", precio: 12000, categoria: "Consumición", imagen: "vodka.png" },
  { id: "fernet-coca", nombre: "Fernet con Coca", descripcion: "Vaso de fernet branca.", precio: 12000, categoria: "Consumición", imagen: "fernet.png" },

  // ---------- Combos ----------
  { id: "combo-branca", nombre: "Branca + 1 Coca", descripcion: "", precio: 55000, categoria: "Combos", imagen: "combo-branca.png" },
  { id: "combo-sky-jugo", nombre: "Skyy + 1 jugo", descripcion: "", precio: 40000, categoria: "Combos", imagen: "combo-sky-jugo.png" },
  { id: "combo-sky-speed", nombre: "Skyy + 5 Speed", descripcion: "", precio: 50000, categoria: "Combos", imagen: "combo-sky-speed.png" },
  { id: "combo-gin", nombre: "Gin + tónica", descripcion: "", precio: 40000, categoria: "Combos", imagen: "combo-gin.png" },
  { id: "combo-absolut", nombre: "Absolut + 5 Speed", descripcion: "", precio: 70000, categoria: "Combos", imagen: "combo-absolut.png" },
  { id: "combo-jagger", nombre: "Jäger + 5 Red Bull", descripcion: "", precio: 75000, categoria: "Combos", imagen: "combo-jagger.png" },
  { id: "combo-red-label", nombre: "Red Label + 5 Red Bull", descripcion: "", precio: 75000, categoria: "Combos", imagen: "combo-red-label.png" },
  

  // ---------- Champagne & Espumantes ----------
  { id: "baron-b", nombre: "Barón B", descripcion: "", precio: 70000, categoria: "Champagne & Espumantes", imagen: "baron-b.png" },
  { id: "chandon", nombre: "Chandon", descripcion: "", precio: 35000, categoria: "Champagne & Espumantes", imagen: "chandon.png" },
  { id: "mumm-navarro", nombre: "Mumm / Navarro", descripcion: "", precio: 24000, categoria: "Champagne & Espumantes", imagen: "mumm-navarro.png" },
  { id: "novecento", nombre: "Novecento", descripcion: "", precio: 15000, categoria: "Champagne & Espumantes", imagen: "novecento.png" },
  { id: "cosecha", nombre: "Cosecha", descripcion: "", precio: 15000, categoria: "Champagne & Espumantes", imagen: "cosecha.png" },

  // ---------- Sin alcohol ----------
  { id: "speed", nombre: "Speed", descripcion: "", precio: 4000, categoria: "Sin alcohol", imagen: "speed.png" },
  { id: "agua", nombre: "Agua", descripcion: "", precio: 3000, categoria: "Sin alcohol", imagen: "agua.png" },

  // ---------- Cervezas (última) ----------
  { id: "budweiser", nombre: "Budweiser", descripcion: "", precio: 6000, categoria: "Cervezas", imagen: "budweiser.png" },
  { id: "andes", nombre: "Andes", descripcion: "", precio: 7000, categoria: "Cervezas", imagen: "andes.png" },
  { id: "corona", nombre: "Corona", descripcion: "", precio: 8000, categoria: "Cervezas", imagen: "corona.png" }
];

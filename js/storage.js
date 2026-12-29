// storage.js - Persistencia local y autenticación de administrador (sin servidor)
// Los productos se guardan en localStorage del navegador.
// La contraseña de administrador la configurás vos la primera vez que entrás al panel.
// No está hardcodeada en el código.

const STORAGE_KEY = "helipuerto_productos_v1";
const STORAGE_ADMIN_KEY = "helipuerto_admin_password";
const STORAGE_ADMIN_SESSION = "helipuerto_admin_session";

function cargarProductos() {
  const guardado = localStorage.getItem(STORAGE_KEY);
  if (guardado) {
    try {
      const datos = JSON.parse(guardado);
      if (Array.isArray(datos) && datos.length > 0) return datos;
    } catch (e) {
      console.warn("localStorage corrupto, usando valores por defecto");
    }
  }

  // Valores por defecto de productos.js (clonados para no mutar el original)
  return PRODUCTOS.map((p) => ({ ...p, imagenDataURL: p.imagenDataURL || null }));
}

function guardarProductos(lista) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
}

function resetearProductos() {
  localStorage.removeItem(STORAGE_KEY);
  return cargarProductos();
}

// ---------- Autenticación de administrador ----------
// La contraseña se guarda en localStorage (no en el código).
// La primera vez que se abre admin.html se puede crear.

function existeContrasenaAdmin() {
  return !!localStorage.getItem(STORAGE_ADMIN_KEY);
}

function configurarContrasenaAdmin(nueva) {
  if (!nueva || nueva.length < 4) return false;
  localStorage.setItem(STORAGE_ADMIN_KEY, nueva);
  return true;
}

function verificarContrasenaAdmin(clave) {
  const guardada = localStorage.getItem(STORAGE_ADMIN_KEY);
  return guardada === clave;
}

function iniciarSesionAdmin() {
  localStorage.setItem(STORAGE_ADMIN_SESSION, "1");
}

function estaAutenticado() {
  return localStorage.getItem(STORAGE_ADMIN_SESSION) === "1";
}

function cerrarSesionAdmin() {
  localStorage.removeItem(STORAGE_ADMIN_SESSION);
}

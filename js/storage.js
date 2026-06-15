const STORAGE_USUARIOS = "usuarios";
const STORAGE_TAREAS = "tareas";
const STORAGE_SESION = "sesion";

const usuariosIniciales = [
  { id: 1, nombreUsuario: "admin", contrasena: "123456", rol: "Administrador" },
  { id: 2, nombreUsuario: "jorge", contrasena: "123456", rol: "Usuario Normal" },
  { id: 3, nombreUsuario: "maria", contrasena: "123456", rol: "Usuario Normal" }
];


const tareasIniciales = [
  {
    id: 1,
    titulo: "Crear estructura del proyecto",
    estado: "Pendiente",
    fechaCreacion: "2026-06-10",
    fechaVencimiento: "2026-06-16",
    idUsuario: 2
  },
  {
    id: 2,
    titulo: "Diseñar base de datos",
    estado: "Completada",
    fechaCreacion: "2026-06-10",
    fechaVencimiento: "2026-06-12",
    idUsuario: 2
  },
  {
    id: 3,
    titulo: "Validar formulario de usuarios",
    estado: "Pendiente",
    fechaCreacion: "2026-06-11",
    fechaVencimiento: "2026-06-18",
    idUsuario: 3
  },
  {
    id: 4,
    titulo: "Revisar tareas vencidas",
    estado: "Pendiente",
    fechaCreacion: "2026-06-01",
    fechaVencimiento: "2026-06-05",
    idUsuario: 3
  },
  {
    id: 5,
    titulo: "Preparar entrega final",
    estado: "Pendiente",
    fechaCreacion: "2026-06-12",
    fechaVencimiento: "2026-06-20",
    idUsuario: 2
  }
];

export function inicializarDatos() {
  if (!localStorage.getItem(STORAGE_USUARIOS)) {
    localStorage.setItem(STORAGE_USUARIOS, JSON.stringify(usuariosIniciales));
  }

  if (!localStorage.getItem(STORAGE_TAREAS)) {
    localStorage.setItem(STORAGE_TAREAS, JSON.stringify(tareasIniciales));
  }
}

export function obtenerUsuarios() {
  return JSON.parse(localStorage.getItem(STORAGE_USUARIOS)) || [];
}

export function guardarUsuarios(usuarios) {
  localStorage.setItem(STORAGE_USUARIOS, JSON.stringify(usuarios));
}

export function obtenerTareas() {
  return JSON.parse(localStorage.getItem(STORAGE_TAREAS)) || [];
}

export function guardarTareas(tareas) {
  localStorage.setItem(STORAGE_TAREAS, JSON.stringify(tareas));
}

export function guardarSesion(usuario) {
  localStorage.setItem(STORAGE_SESION, JSON.stringify(usuario));
}

export function obtenerSesion() {
  return JSON.parse(localStorage.getItem(STORAGE_SESION));
}

export function cerrarSesion() {
  localStorage.removeItem(STORAGE_SESION);
}

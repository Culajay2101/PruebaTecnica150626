import {
  inicializarDatos,
  obtenerUsuarios,
  guardarUsuarios,
  obtenerTareas,
  guardarTareas
} from "./storage.js";


import {
  login,
  logout,
  getUsuarioActivo,
  esAdmin
} from "./auth.js";

import {
  mostrarMensaje,
  cambiarVista,
  cargarUsuariosSelect,
  renderizarTareas
} from "./dom.js";

inicializarDatos();

const loginForm = document.querySelector("#login-form");
const usuarioForm = document.querySelector("#usuario-form");
const tareaForm = document.querySelector("#tarea-form");
const btnLogout = document.querySelector("#btn-logout");
const filtroEstado = document.querySelector("#filtro-estado");
const listaTareas = document.querySelector("#lista-tareas");

let usuarioActivo = getUsuarioActivo();

cambiarVista(usuarioActivo);

if (usuarioActivo) {
  cargarUsuariosSelect(usuarioActivo);
  actualizarTareas();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const nombreUsuario = document.querySelector("#login-usuario").value.trim();
  const contrasena = document.querySelector("#login-contrasena").value.trim();

  const usuario = login(nombreUsuario, contrasena);

  if (!usuario) {
    mostrarMensaje("Usuario o contraseña incorrectos");
    return;
  }

  usuarioActivo = usuario;
  cambiarVista(usuarioActivo);
  cargarUsuariosSelect(usuarioActivo);
  actualizarTareas();

  loginForm.reset();
});

btnLogout.addEventListener("click", () => {
  logout();
  usuarioActivo = null;
  cambiarVista(null);
});

usuarioForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!esAdmin(usuarioActivo)) {
    mostrarMensaje("No tienes permiso para crear usuarios");
    return;
  }

  const nombreUsuario = document.querySelector("#nuevo-usuario").value.trim();
  const contrasena = document.querySelector("#nueva-contrasena").value.trim();
  const rol = document.querySelector("#nuevo-rol").value;

  const usuarios = obtenerUsuarios();

  const existeUsuario = usuarios.some((usuario) => usuario.nombreUsuario === nombreUsuario);

  if (existeUsuario) {
    mostrarMensaje("Ese usuario ya existe");
    return;
  }

  const nuevoUsuario = {
    id: Date.now(),
    nombreUsuario,
    contrasena,
    rol
  };

  usuarios.push(nuevoUsuario);
  guardarUsuarios(usuarios);

  usuarioForm.reset();
  cargarUsuariosSelect(usuarioActivo);
  mostrarMensaje("Usuario creado correctamente");
});

tareaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const titulo = document.querySelector("#titulo-tarea").value.trim();
  const fechaVencimiento = document.querySelector("#fecha-vencimiento").value;
  const idUsuario = Number(document.querySelector("#usuario-asignado").value);

  const fechaCreacion = new Date().toISOString().split("T")[0];

  if (fechaVencimiento < fechaCreacion) {
    mostrarMensaje("La fecha de vencimiento no puede ser anterior a la fecha de creación");
    return;
  }

  if (!esAdmin(usuarioActivo) && idUsuario !== usuarioActivo.id) {
    mostrarMensaje("No puedes asignar tareas a otros usuarios");
    return;
  }

  const tareas = obtenerTareas();

  const nuevaTarea = {
    id: Date.now(),
    titulo,
    estado: "Pendiente",
    fechaCreacion,
    fechaVencimiento,
    idUsuario
  };

  tareas.push(nuevaTarea);
  guardarTareas(tareas);

  document.dispatchEvent(new CustomEvent("tareasActualizadas"));

  tareaForm.reset();
});

filtroEstado.addEventListener("change", actualizarTareas);

listaTareas.addEventListener("click", (event) => {
  const boton = event.target.closest("button");

  if (!boton) {
    return;
  }

  const id = Number(boton.dataset.id);
  const accion = boton.dataset.accion;

  const tareas = obtenerTareas();
  const tarea = tareas.find((item) => item.id === id);

  if (!tarea) {
    mostrarMensaje("Tarea no encontrada");
    return;
  }

  if (!esAdmin(usuarioActivo) && tarea.idUsuario !== usuarioActivo.id) {
    mostrarMensaje("No tienes permiso para modificar esta tarea");
    return;
  }

  if (accion === "completar") {
    tarea.estado = "Completada";
    guardarTareas(tareas);
  }

  // SE LIMITO A SOLO ADMIN
  // if (accion === "eliminar") {
  //   const nuevasTareas = tareas.filter((item) => item.id !== id);
  //   guardarTareas(nuevasTareas);
  // }

if (accion === "eliminar") {
  if (!esAdmin(usuarioActivo)) {
    mostrarMensaje("Solo el administrador puede eliminar tareas");
    return;
  }

  const nuevasTareas = tareas.filter((item) => item.id !== id);
  guardarTareas(nuevasTareas);
}

  document.dispatchEvent(new CustomEvent("tareasActualizadas"));
});

document.addEventListener("tareasActualizadas", actualizarTareas);

function actualizarTareas() {
  const usuarios = obtenerUsuarios();
  const filtro = filtroEstado.value;
  let tareas = obtenerTareas();

  if (!esAdmin(usuarioActivo)) {
    tareas = tareas.filter((tarea) => tarea.idUsuario === usuarioActivo.id);
  }

  if (filtro !== "Todas") {
    tareas = tareas.filter((tarea) => tarea.estado === filtro);
  }

  tareas.sort((a, b) => new Date(a.fechaVencimiento) - new Date(b.fechaVencimiento));

  renderizarTareas(tareas, usuarios, usuarioActivo);
}

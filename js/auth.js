import {
  obtenerUsuarios,
  guardarSesion,
  obtenerSesion,
  cerrarSesion
} from "./storage.js";


export function login(nombreUsuario, contrasena) {
  const usuarios = obtenerUsuarios();

  const usuario = usuarios.find(
    (item) => item.nombreUsuario === nombreUsuario && item.contrasena === contrasena
  );

  if (!usuario) {
    return null;
  }

  guardarSesion(usuario);
  return usuario;
}

export function getUsuarioActivo() {
  return obtenerSesion();
}

export function logout() {
  cerrarSesion();
}

export function esAdmin(usuario) {
  return usuario && usuario.rol === "Administrador";
}

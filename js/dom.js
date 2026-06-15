import { obtenerUsuarios } from "./storage.js";
import { esAdmin } from "./auth.js";

export function mostrarMensaje(mensaje) {
  alert(mensaje);
}


export function cambiarVista(usuario) {
  const loginSection = document.querySelector("#login-section");
  const appSection = document.querySelector("#app-section");
  const adminSection = document.querySelector("#admin-section");
  const usuarioActivo = document.querySelector("#usuario-activo");

  if (usuario) {
    loginSection.classList.add("oculto");
    appSection.classList.remove("oculto");
    usuarioActivo.textContent = `${usuario.nombreUsuario} - ${usuario.rol}`;

    if (esAdmin(usuario)) {
      adminSection.classList.remove("oculto");
    } else {
      adminSection.classList.add("oculto");
    }
  } else {
    loginSection.classList.remove("oculto");
    appSection.classList.add("oculto");
  }
}

export function cargarUsuariosSelect(usuarioActivo) {
  const select = document.querySelector("#usuario-asignado");
  const usuarios = obtenerUsuarios();

  select.innerHTML = "";

  if (esAdmin(usuarioActivo)) {
    usuarios
      .filter((usuario) => usuario.rol === "Usuario Normal")
      .forEach((usuario) => {
        const option = document.createElement("option");
        option.value = usuario.id;
        option.textContent = usuario.nombreUsuario;
        select.appendChild(option);
      });
  } else {
    const option = document.createElement("option");
    option.value = usuarioActivo.id;
    option.textContent = usuarioActivo.nombreUsuario;
    select.appendChild(option);
  }
}

export function renderizarTareas(tareas, usuarios, usuarioActivo) {
  const contenedor = document.querySelector("#lista-tareas");
  contenedor.innerHTML = "";

  if (tareas.length === 0) {
    contenedor.innerHTML = "<p>No hay tareas para mostrar.</p>";
    return;
  }

  tareas.forEach((tarea) => {
    const usuario = usuarios.find((item) => item.id === Number(tarea.idUsuario));
    const estaVencida =
      tarea.estado === "Pendiente" &&
      new Date(tarea.fechaVencimiento) < new Date(new Date().toISOString().split("T")[0]);

    const div = document.createElement("div");
    div.classList.add("tarea");

    if (estaVencida) {
      div.classList.add("vencida");
    }

    if (tarea.estado === "Completada") {
      div.classList.add("completada");
    }

    div.innerHTML = `
      <h3>${tarea.titulo}</h3>
      <p><strong>Estado:</strong> ${tarea.estado}</p>
      <p><strong>Creación:</strong> ${tarea.fechaCreacion}</p>
      <p><strong>Vencimiento:</strong> ${tarea.fechaVencimiento}</p>
      <p><strong>Asignado a:</strong> ${usuario ? usuario.nombreUsuario : "Sin usuario"}</p>
      ${estaVencida ? "<p><strong>Alerta:</strong> Tarea vencida</p>" : ""}
    <div class="tarea-botones">
  ${
    tarea.estado === "Pendiente"
      ? `<button class="btn-completar" data-accion="completar" data-id="${tarea.id}">Completar</button>`
      : ""
  }

  ${
    esAdmin(usuarioActivo)
      ? `<button class="btn-eliminar" data-accion="eliminar" data-id="${tarea.id}">Eliminar</button>`
      : ""
  }
</div>
    `;

    contenedor.appendChild(div);
  });
}

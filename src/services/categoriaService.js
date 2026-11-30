import { api } from "./api";

export async function listarCategorias() {
  const respuesta = await api.get("/categorias");
  return respuesta.data;
}

export async function obtenerCategoria(id) {
  const respuesta = await api.get("/categorias/" + id);
  return respuesta.data;
}

export async function crearCategoria(dto) {
  const respuesta = await api.post("/categorias", dto);
  return respuesta.data;
}

export async function actualizarCategoria(id, dto) {
  const respuesta = await api.put("/categorias/" + id, dto);
  return respuesta.data;
}

export async function desactivarCategoria(id) {
  await api.delete("/categorias/" + id);
}

import { api } from "./api";

export async function listarServicios(filtros) {
  const respuesta = await api.get("/servicios", { params: filtros });
  return respuesta.data;
}

export async function obtenerServicio(codigo) {
  const respuesta = await api.get("/servicios/" + codigo);
  return respuesta.data;
}

export async function crearServicio(dto) {
  const respuesta = await api.post("/servicios", dto);
  return respuesta.data;
}

export async function actualizarServicio(codigo, dto) {
  const respuesta = await api.put("/servicios/" + codigo, dto);
  return respuesta.data;
}

export async function desactivarServicio(codigo) {
  await api.delete("/servicios/" + codigo);
}

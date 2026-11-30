import { api } from "./api";
import { crearCitaDesdeApi } from "../dto/cita.dto";

export async function listarCitas() {
  const respuesta = await api.get("/citas");
  return respuesta.data.map(crearCitaDesdeApi);
}

export async function obtenerCita(id) {
  const respuesta = await api.get("/citas/" + id);
  return crearCitaDesdeApi(respuesta.data);
}

export async function reservarCita(dto) {
  const respuesta = await api.post("/citas", dto);
  return crearCitaDesdeApi(respuesta.data);
}

export async function cambiarEstado(id, estado) {
  const respuesta = await api.put("/citas/" + id + "/estado", { estado: estado });
  return crearCitaDesdeApi(respuesta.data);
}

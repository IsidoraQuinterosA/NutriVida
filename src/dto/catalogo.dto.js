import { crearIdDesdeNombre } from "../services/categoriasService";

export function crearServicioDto(formulario) {
  return {
    codigo: formulario.codigo,
    categoria: formulario.categoria,
    nombre: formulario.nombre,
    duracion: formulario.duracion,
    modalidad: formulario.modalidad,
    precio: formulario.precio,
    precioOferta: formulario.precioOferta,
    cupos: formulario.cupos,
    descripcion: formulario.descripcion,
  };
}

export function crearCategoriaDto(formulario, esNueva) {
  const dto = { nombre: formulario.nombre, descripcion: formulario.descripcion };
  if (esNueva) {
    dto.id = crearIdDesdeNombre(formulario.nombre);
  }
  return dto;
}

export function crearReservaDto(formulario, items) {
  return {
    nutricionistaCodigo: formulario.nutricionistaId,
    fecha: formulario.fecha,
    hora: formulario.hora,
    motivo: formulario.motivo,
    servicios: items.map((item) => ({ codigo: item.codigo, cantidad: item.cantidad })),
  };
}

export function crearCitaDesdeApi(cita) {
  return {
    id: cita.id,
    numero: cita.numero,
    pacienteNombre: cita.pacienteNombre,
    pacienteCorreo: cita.pacienteCorreo,
    nutricionistaId: cita.nutricionistaCodigo,
    fecha: cita.fecha,
    hora: cita.hora,
    motivo: cita.motivo,
    servicios: cita.servicios,
    total: cita.total,
    estado: cita.estado,
  };
}

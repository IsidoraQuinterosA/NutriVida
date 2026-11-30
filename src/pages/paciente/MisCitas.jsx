import { useState, useEffect } from "react";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import ListaMisCitas from "../../components/organisms/ListaMisCitas";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { listarCitas, cambiarEstado } from "../../services/citaService";
import { agregarNombreNutricionista } from "../../services/nutricionistasService";
import { obtenerMensajeError } from "../../services/api";
import { ordenarCitas } from "../../utils/fechas";

function MisCitas() {
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  useTituloPagina("Mis citas");

  useEffect(() => {
    listarCitas()
      .then((lista) => setCitas(lista))
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }, []);

  async function cancelar(id) {
    try {
      const actualizada = await cambiarEstado(id, "cancelada");
      setCitas(citas.map((cita) => (cita.id === id ? actualizada : cita)));
      setError("");
      setMensaje("La cita " + actualizada.numero + " quedó cancelada.");
    } catch (falla) {
      setMensaje("");
      setError(obtenerMensajeError(falla));
    }
  }

  return (
    <PlantillaPanel titulo="Mis citas">
      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {cargando ? (
        <p role="status">Cargando citas...</p>
      ) : (
        <ListaMisCitas
          citas={agregarNombreNutricionista(ordenarCitas(citas))}
          mensajeVacio="Todavía no tienes citas."
          onCancelar={cancelar}
        />
      )}
    </PlantillaPanel>
  );
}

export default MisCitas;

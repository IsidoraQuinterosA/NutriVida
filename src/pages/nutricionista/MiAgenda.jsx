import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import AgendaNutricionista from "../../components/organisms/AgendaNutricionista";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { listarCitas, cambiarEstado } from "../../services/citaService";
import { obtenerMensajeError } from "../../services/api";
import { ordenarCitas } from "../../utils/fechas";

function MiAgenda() {
  const navigate = useNavigate();
  const [citas, setCitas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  useTituloPagina("Mi agenda");

  useEffect(() => {
    listarCitas()
      .then((lista) => setCitas(lista))
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }, []);

  async function actualizarEstado(citaId, estado) {
    try {
      const actualizada = await cambiarEstado(citaId, estado);
      setCitas(citas.map((cita) => (cita.id === citaId ? actualizada : cita)));
      setError("");
    } catch (falla) {
      setError(obtenerMensajeError(falla));
    }
  }

  return (
    <PlantillaPanel titulo="Mi agenda">
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      {cargando ? (
        <p role="status">Cargando agenda...</p>
      ) : (
        <AgendaNutricionista
          citas={ordenarCitas(citas)}
          mensajeVacio="No tienes citas en tu agenda."
          onCambiarEstado={actualizarEstado}
          onVerFicha={(correo) => navigate("/nutricionista/pacientes/" + correo)}
        />
      )}
    </PlantillaPanel>
  );
}

export default MiAgenda;

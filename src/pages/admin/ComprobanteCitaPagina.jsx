import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import ComprobanteCita from "../../components/organisms/ComprobanteCita";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { obtenerCita, cambiarEstado } from "../../services/citaService";
import { obtenerNutricionista } from "../../services/nutricionistasService";
import { obtenerMensajeError } from "../../services/api";

function ComprobanteCitaPagina() {
  const navigate = useNavigate();
  const params = useParams();
  const [cita, setCita] = useState(null);
  const [error, setError] = useState("");
  useTituloPagina("Comprobante de la cita");

  useEffect(() => {
    obtenerCita(params.id)
      .then(setCita)
      .catch((falla) => setError(obtenerMensajeError(falla)));
  }, [params.id]);

  async function actualizarEstado(estado) {
    try {
      setCita(await cambiarEstado(cita.id, estado));
      setError("");
    } catch (falla) {
      setError(obtenerMensajeError(falla));
    }
  }

  if (!cita) {
    return (
      <PlantillaPanel titulo="Comprobante de la cita">
        {error ? <div className="alert alert-danger" role="alert">{error}</div> : <p role="status">Cargando cita...</p>}
      </PlantillaPanel>
    );
  }

  return (
    <PlantillaPanel titulo="Comprobante de la cita">
      {error && <div className="alert alert-danger" role="alert">{error}</div>}
      <ComprobanteCita
        cita={cita}
        nutricionistaNombre={obtenerNutricionista(cita.nutricionistaId).nombre}
        onCambiarEstado={actualizarEstado}
        onVolver={() => navigate("/admin/citas")}
      />
    </PlantillaPanel>
  );
}

export default ComprobanteCitaPagina;

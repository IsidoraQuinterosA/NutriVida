import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import TablaServicios from "../../components/organisms/TablaServicios";
import Boton from "../../components/atoms/Boton";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { listarServicios, desactivarServicio } from "../../services/servicioService";
import { listarCategorias } from "../../services/categoriaService";
import { obtenerMensajeError } from "../../services/api";

function ServiciosAdmin() {
  const navigate = useNavigate();
  const [servicios, setServicios] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  useTituloPagina("Servicios");

  function cargar() {
    return Promise.all([listarServicios(), listarCategorias()])
      .then((resultados) => {
        setServicios(resultados[0]);
        setCategorias(resultados[1]);
      })
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }

  useEffect(() => {
    Promise.all([listarServicios(), listarCategorias()])
      .then((resultados) => {
        setServicios(resultados[0]);
        setCategorias(resultados[1]);
      })
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }, []);

  async function eliminar(codigo) {
    const servicio = servicios.find((s) => s.codigo === codigo);
    try {
      await desactivarServicio(codigo);
      setError("");
      setMensaje(servicio.nombre + " quedó desactivado y ya no aparece en el catálogo.");
      await cargar();
    } catch (falla) {
      setMensaje("");
      setError(obtenerMensajeError(falla));
    }
  }

  return (
    <PlantillaPanel titulo="Servicios">
      <div className="mb-3">
        <Boton texto="Nuevo servicio" onClick={() => navigate("/admin/servicios/nuevo")} />
      </div>

      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      {cargando ? (
        <p role="status">Cargando servicios...</p>
      ) : (
        <TablaServicios
          servicios={servicios}
          categorias={categorias}
          onVer={(codigo) => navigate("/servicios/" + codigo)}
          onEditar={(codigo) => navigate("/admin/servicios/" + codigo + "/editar")}
          onEliminar={eliminar}
        />
      )}
    </PlantillaPanel>
  );
}

export default ServiciosAdmin;

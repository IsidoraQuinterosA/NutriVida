import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import TablaCategorias from "../../components/organisms/TablaCategorias";
import Boton from "../../components/atoms/Boton";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { listarCategorias, desactivarCategoria } from "../../services/categoriaService";
import { listarServicios } from "../../services/servicioService";
import { obtenerMensajeError } from "../../services/api";

function CategoriasAdmin() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState([]);
  const [servicios, setServicios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  useTituloPagina("Categorías");

  function cargar() {
    return Promise.all([listarCategorias(), listarServicios()])
      .then((resultados) => {
        setCategorias(resultados[0]);
        setServicios(resultados[1]);
      })
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }

  useEffect(() => {
    Promise.all([listarCategorias(), listarServicios()])
      .then((resultados) => {
        setCategorias(resultados[0]);
        setServicios(resultados[1]);
      })
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }, []);

  async function eliminar(id) {
    const categoria = categorias.find((c) => c.id === id);
    try {
      await desactivarCategoria(id);
      setError("");
      setMensaje(categoria.nombre + " quedó desactivada.");
      await cargar();
    } catch (falla) {
      setMensaje("");
      setError(obtenerMensajeError(falla));
    }
  }

  return (
    <PlantillaPanel titulo="Categorías">
      <div className="mb-3">
        <Boton texto="Nueva categoría" onClick={() => navigate("/admin/categorias/nueva")} />
      </div>

      {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
      {error && <div className="alert alert-danger" role="alert">{error}</div>}

      {cargando ? (
        <p role="status">Cargando categorías...</p>
      ) : (
        <TablaCategorias
          categorias={categorias}
          contarServicios={(id) => servicios.filter((s) => s.categoria === id).length}
          onEditar={(id) => navigate("/admin/categorias/" + id + "/editar")}
          onEliminar={eliminar}
        />
      )}
    </PlantillaPanel>
  );
}

export default CategoriasAdmin;

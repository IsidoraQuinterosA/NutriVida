import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";
import PlantillaPrincipal from "../components/templates/PlantillaPrincipal";
import BarraFiltros from "../components/molecules/BarraFiltros";
import CatalogoServicios from "../components/organisms/CatalogoServicios";
import { useTituloPagina } from "../hooks/useTituloPagina";
import { useSolicitud } from "../hooks/useSolicitud";
import { listarServicios } from "../services/servicioService";
import { listarCategorias } from "../services/categoriaService";
import { obtenerMensajeError } from "../services/api";

function Servicios() {
  const navigate = useNavigate();
  const solicitud = useSolicitud();
  const [texto, setTexto] = useState("");
  const [categoria, setCategoria] = useState("");
  const [servicios, setServicios] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  useTituloPagina("Servicios");

  useEffect(() => {
    listarCategorias()
      .then((lista) => setCategorias(lista))
      .catch((falla) => setError(obtenerMensajeError(falla)));
  }, []);

  useEffect(() => {
    listarServicios({ q: texto, categoria: categoria })
      .then((lista) => {
        setServicios(lista);
        setError("");
      })
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }, [texto, categoria]);

  function agregar(servicio) {
    solicitud.agregar(servicio);
    setMensaje(servicio.nombre + " se agregó a tu solicitud.");
  }

  return (
    <PlantillaPrincipal>
      <Container className="py-5">
        <h1 className="mb-4">Nuestros servicios</h1>

        <BarraFiltros
          texto={texto}
          onCambiarTexto={(e) => setTexto(e.target.value)}
          categoria={categoria}
          onCambiarCategoria={(e) => setCategoria(e.target.value)}
          categorias={categorias}
        />

        {mensaje && <div className="alert alert-success" role="status">{mensaje}</div>}
        {error && <div className="alert alert-danger" role="alert">{error}</div>}

        {cargando ? (
          <p role="status">Cargando servicios...</p>
        ) : (
          <CatalogoServicios
            servicios={servicios}
            onVerDetalle={(codigo) => navigate("/servicios/" + codigo)}
            onAgregar={agregar}
          />
        )}
      </Container>
    </PlantillaPrincipal>
  );
}

export default Servicios;

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container, Row, Col } from "react-bootstrap";
import PlantillaPrincipal from "../components/templates/PlantillaPrincipal";
import DetalleServicio from "../components/organisms/DetalleServicio";
import Boton from "../components/atoms/Boton";
import { useTituloPagina } from "../hooks/useTituloPagina";
import { useSolicitud } from "../hooks/useSolicitud";
import { obtenerServicio } from "../services/servicioService";
import { obtenerCategoria } from "../services/categoriaService";
import { obtenerMensajeError } from "../services/api";

function DetalleServicioPagina() {
  const navigate = useNavigate();
  const params = useParams();
  const solicitud = useSolicitud();
  const [servicio, setServicio] = useState(null);
  const [categoriaNombre, setCategoriaNombre] = useState("");
  const [error, setError] = useState("");
  const [agregado, setAgregado] = useState(false);
  useTituloPagina(servicio ? servicio.nombre : "Servicio");

  useEffect(() => {
    obtenerServicio(params.codigo)
      .then((encontrado) => {
        setServicio(encontrado);
        return obtenerCategoria(encontrado.categoria);
      })
      .then((categoria) => setCategoriaNombre(categoria.nombre))
      .catch((falla) => setError(obtenerMensajeError(falla)));
  }, [params.codigo]);

  if (error && !servicio) {
    return (
      <PlantillaPrincipal>
        <Container className="py-5">
          <h1 className="h3">Servicio no encontrado</h1>
          <p>{error}</p>
          <Boton texto="Ver servicios" onClick={() => navigate("/servicios")} />
        </Container>
      </PlantillaPrincipal>
    );
  }

  if (!servicio) {
    return (
      <PlantillaPrincipal>
        <Container className="py-5">
          <p role="status">Cargando servicio...</p>
        </Container>
      </PlantillaPrincipal>
    );
  }

  function agregar() {
    solicitud.agregar(servicio);
    setAgregado(true);
  }

  return (
    <PlantillaPrincipal>
      <Container className="py-5">
        <Row className="justify-content-center">
          <Col xs={12} lg={8}>
            {agregado && (
              <div className="alert alert-success" role="status">
                Servicio agregado a tu solicitud.
              </div>
            )}
            <DetalleServicio
              servicio={servicio}
              categoriaNombre={categoriaNombre}
              onAgregar={agregar}
              onVolver={() => navigate(-1)}
            />
          </Col>
        </Row>
      </Container>
    </PlantillaPrincipal>
  );
}

export default DetalleServicioPagina;

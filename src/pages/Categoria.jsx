import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Container } from "react-bootstrap";
import PlantillaPrincipal from "../components/templates/PlantillaPrincipal";
import CatalogoServicios from "../components/organisms/CatalogoServicios";
import Boton from "../components/atoms/Boton";
import { useTituloPagina } from "../hooks/useTituloPagina";
import { useSolicitud } from "../hooks/useSolicitud";
import { obtenerCategoria } from "../services/categoriaService";
import { listarServicios } from "../services/servicioService";
import { obtenerMensajeError } from "../services/api";

function Categoria() {
  const navigate = useNavigate();
  const params = useParams();
  const solicitud = useSolicitud();
  const [categoria, setCategoria] = useState(null);
  const [servicios, setServicios] = useState([]);
  const [error, setError] = useState("");
  useTituloPagina(categoria ? categoria.nombre : "Categoría");

  useEffect(() => {
    Promise.all([obtenerCategoria(params.id), listarServicios({ categoria: params.id })])
      .then((resultados) => {
        setCategoria(resultados[0]);
        setServicios(resultados[1]);
      })
      .catch((falla) => setError(obtenerMensajeError(falla)));
  }, [params.id]);

  return (
    <PlantillaPrincipal>
      <Container className="py-5">
        {error && (
          <>
            <h1 className="h3">Categoría no encontrada</h1>
            <p>{error}</p>
          </>
        )}
        {!error && !categoria && <p role="status">Cargando categoría...</p>}
        {categoria && (
          <>
            <h1>{categoria.nombre}</h1>
            <p className="mb-5">{categoria.descripcion}</p>
            <CatalogoServicios
              servicios={servicios}
              onVerDetalle={(codigo) => navigate("/servicios/" + codigo)}
              onAgregar={solicitud.agregar}
            />
          </>
        )}

        <div className="mt-4">
          <Boton texto="Ver todas las categorías" variante="outline-secondary" onClick={() => navigate("/categorias")} />
        </div>
      </Container>
    </PlantillaPrincipal>
  );
}

export default Categoria;

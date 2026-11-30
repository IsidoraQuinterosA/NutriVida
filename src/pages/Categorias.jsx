import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Container } from "react-bootstrap";
import PlantillaPrincipal from "../components/templates/PlantillaPrincipal";
import ListaCategorias from "../components/organisms/ListaCategorias";
import { useTituloPagina } from "../hooks/useTituloPagina";
import { listarCategorias } from "../services/categoriaService";
import { obtenerMensajeError } from "../services/api";

function Categorias() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  useTituloPagina("Categorías");

  useEffect(() => {
    listarCategorias()
      .then((lista) => setCategorias(lista))
      .catch((falla) => setError(obtenerMensajeError(falla)))
      .finally(() => setCargando(false));
  }, []);

  return (
    <PlantillaPrincipal>
      <Container className="py-5">
        <h1 className="mb-5">Categorías</h1>
        {error && <div className="alert alert-danger" role="alert">{error}</div>}
        {cargando ? (
          <p role="status">Cargando categorías...</p>
        ) : (
          <ListaCategorias
            categorias={categorias}
            onSeleccionar={(id) => navigate("/categorias/" + id)}
          />
        )}
      </Container>
    </PlantillaPrincipal>
  );
}

export default Categorias;

import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import FormularioCategoria from "../../components/organisms/FormularioCategoria";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { obtenerCategoria, actualizarCategoria } from "../../services/categoriaService";
import { obtenerMensajeError } from "../../services/api";
import { crearCategoriaDto } from "../../dto/catalogo.dto";

function EditarCategoria() {
  const navigate = useNavigate();
  const params = useParams();
  const [categoria, setCategoria] = useState(null);
  const [errorCarga, setErrorCarga] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");
  useTituloPagina("Editar categoría");

  useEffect(() => {
    obtenerCategoria(params.id)
      .then(setCategoria)
      .catch((falla) => setErrorCarga(obtenerMensajeError(falla)));
  }, [params.id]);

  async function guardar(datos) {
    setErrorGeneral("");
    try {
      await actualizarCategoria(categoria.id, crearCategoriaDto(datos, false));
      navigate("/admin/categorias");
    } catch (falla) {
      setErrorGeneral(obtenerMensajeError(falla));
    }
  }

  if (errorCarga) {
    return (
      <PlantillaPanel titulo="Editar categoría">
        <div className="alert alert-danger" role="alert">{errorCarga}</div>
      </PlantillaPanel>
    );
  }

  if (!categoria) {
    return (
      <PlantillaPanel titulo="Editar categoría">
        <p role="status">Cargando categoría...</p>
      </PlantillaPanel>
    );
  }

  return (
    <PlantillaPanel titulo={"Editar " + categoria.nombre}>
      <FormularioCategoria
        categoriaInicial={categoria}
        errorGeneral={errorGeneral}
        onEnviar={guardar}
        onCancelar={() => navigate("/admin/categorias")}
      />
    </PlantillaPanel>
  );
}

export default EditarCategoria;

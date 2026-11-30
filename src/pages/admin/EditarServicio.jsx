import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import FormularioServicio from "../../components/organisms/FormularioServicio";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { obtenerServicio, actualizarServicio } from "../../services/servicioService";
import { listarCategorias } from "../../services/categoriaService";
import { obtenerMensajeError } from "../../services/api";
import { crearServicioDto } from "../../dto/catalogo.dto";

function EditarServicio() {
  const navigate = useNavigate();
  const params = useParams();
  const [servicio, setServicio] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [errorCarga, setErrorCarga] = useState("");
  const [errorGeneral, setErrorGeneral] = useState("");
  useTituloPagina("Editar servicio");

  useEffect(() => {
    Promise.all([obtenerServicio(params.codigo), listarCategorias()])
      .then((resultados) => {
        setServicio(resultados[0]);
        setCategorias(resultados[1]);
      })
      .catch((falla) => setErrorCarga(obtenerMensajeError(falla)));
  }, [params.codigo]);

  async function guardar(datos) {
    setErrorGeneral("");
    try {
      await actualizarServicio(servicio.codigo, crearServicioDto(datos));
      navigate("/admin/servicios");
    } catch (falla) {
      setErrorGeneral(obtenerMensajeError(falla));
    }
  }

  if (errorCarga) {
    return (
      <PlantillaPanel titulo="Editar servicio">
        <div className="alert alert-danger" role="alert">{errorCarga}</div>
      </PlantillaPanel>
    );
  }

  if (!servicio) {
    return (
      <PlantillaPanel titulo="Editar servicio">
        <p role="status">Cargando servicio...</p>
      </PlantillaPanel>
    );
  }

  return (
    <PlantillaPanel titulo={"Editar " + servicio.codigo}>
      <FormularioServicio
        servicioInicial={servicio}
        categorias={categorias}
        errorGeneral={errorGeneral}
        onEnviar={guardar}
        onCancelar={() => navigate("/admin/servicios")}
      />
    </PlantillaPanel>
  );
}

export default EditarServicio;

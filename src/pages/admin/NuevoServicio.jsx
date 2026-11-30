import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import FormularioServicio from "../../components/organisms/FormularioServicio";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { crearServicio } from "../../services/servicioService";
import { listarCategorias } from "../../services/categoriaService";
import { obtenerMensajeError } from "../../services/api";
import { crearServicioDto } from "../../dto/catalogo.dto";

function NuevoServicio() {
  const navigate = useNavigate();
  const [categorias, setCategorias] = useState([]);
  const [errorGeneral, setErrorGeneral] = useState("");
  useTituloPagina("Nuevo servicio");

  useEffect(() => {
    listarCategorias()
      .then((lista) => setCategorias(lista))
      .catch((falla) => setErrorGeneral(obtenerMensajeError(falla)));
  }, []);

  async function guardar(datos) {
    setErrorGeneral("");
    try {
      await crearServicio(crearServicioDto(datos));
      navigate("/admin/servicios");
    } catch (falla) {
      setErrorGeneral(obtenerMensajeError(falla));
    }
  }

  return (
    <PlantillaPanel titulo="Nuevo servicio">
      <FormularioServicio
        categorias={categorias}
        errorGeneral={errorGeneral}
        onEnviar={guardar}
        onCancelar={() => navigate("/admin/servicios")}
      />
    </PlantillaPanel>
  );
}

export default NuevoServicio;

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PlantillaPanel from "../../components/templates/PlantillaPanel";
import FormularioCategoria from "../../components/organisms/FormularioCategoria";
import { useTituloPagina } from "../../hooks/useTituloPagina";
import { crearCategoria } from "../../services/categoriaService";
import { obtenerMensajeError } from "../../services/api";
import { crearCategoriaDto } from "../../dto/catalogo.dto";

function NuevaCategoria() {
  const navigate = useNavigate();
  const [errorGeneral, setErrorGeneral] = useState("");
  useTituloPagina("Nueva categoría");

  async function guardar(datos) {
    setErrorGeneral("");
    try {
      await crearCategoria(crearCategoriaDto(datos, true));
      navigate("/admin/categorias");
    } catch (falla) {
      setErrorGeneral(obtenerMensajeError(falla));
    }
  }

  return (
    <PlantillaPanel titulo="Nueva categoría">
      <FormularioCategoria
        errorGeneral={errorGeneral}
        onEnviar={guardar}
        onCancelar={() => navigate("/admin/categorias")}
      />
    </PlantillaPanel>
  );
}

export default NuevaCategoria;

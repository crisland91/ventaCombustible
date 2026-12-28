import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

// Services
import { getEjecutivos } from "./services/ejecutivos_services";
import { getPeriodos } from "./services/periodos_services";
import { getVentasEjecutivoPeriodo } from "./services/ventas_services";
import { getPPTO } from "./services/ppto_services"

// Components
import SideMenu from "./components/SideMenu";
import Logo from "./components/dash1/Logo";
import Dashboard from "./components/dash1/Dashboard";
import DashboardGen from "./components/general/DashboardGen";
import FiltroVendedorMes from "./components/dash1/FiltroVendedorMes";

function App() {

  // =========================
  // CATÁLOGOS
  // =========================

  const [ejecutivos, setEjecutivos] = useState([]);
  const [periodos, setPeriodos] = useState([]);
  const [loadingCatalogos, setLoadingCatalogos] = useState(true);

  // =========================
  // FILTROS
  // =========================

  const [selectedVendedorId, setSelectedVendedorId] = useState(1);
  const [selectedPeriodoId, setSelectedPeriodoId] = useState(202606);

  // =========================
  // VENTAS
  // =========================

  const [ventas, setVentas] = useState([]);
  const [loadingVentas, setLoadingVentas] = useState(false);

  
  const [ppto, setPpto] = useState([]);
  const [loadingPpto, setLoadingPpto] = useState(false);

  // =========================
  // CARGAR CATÁLOGOS
  // =========================

  useEffect(() => {

    const cargarCatalogos = async () => {

      try {

        const [ejecutivosData, periodosData] = await Promise.all([
          getEjecutivos(),
          getPeriodos()
        ]);

        setEjecutivos(ejecutivosData);
        setPeriodos(periodosData);

      } catch (error) {

        console.error("Error al cargar catálogos:", error);

      } finally {

        setLoadingCatalogos(false);

      }
    };

    cargarCatalogos();

  }, []);

  // =========================
  // CARGAR VENTAS
  // =========================

  useEffect(() => {

    // No hacemos petición si todavía
    // no tenemos los dos filtros
    if (!selectedVendedorId || !selectedPeriodoId) {
      return;
    }

    const cargarVentas = async () => {

      try {
        setLoadingVentas(true);
        const data = await getVentasEjecutivoPeriodo(selectedVendedorId,selectedPeriodoId);
        setVentas(data);
      } catch (error) {
        console.error("Error al cargar ventas:", error);
        setVentas([]);
      } finally {
        setLoadingVentas(false);
      }
    };

    const cargaPpto = async () => {

      try {
        setLoadingPpto(true)
        const dataPPTO = await getPPTO(selectedVendedorId, selectedPeriodoId);
        setPpto(dataPPTO)

      } catch (error) {
        console.error("Error al cargar ppto:", error);
        setPpto([]);
      } finally {
        setLoadingPpto(false);
      }
    };

    cargarVentas();
    cargaPpto();

  }, [selectedVendedorId, selectedPeriodoId]);

  // =========================
  // DARK MODE
  // =========================

  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {

    setDarkMode(!darkMode);

    if (!darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

  };

  // =========================
  // RENDER
  // =========================

  return (

    <BrowserRouter>

      <div className={darkMode ? "dark bg-gray-900" : "bg-gray-200"}>

        <SideMenu
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
        />

        <Logo />

        <Routes>

          <Route
            path="/ejecutivos"
            element={
              <>
                <FiltroVendedorMes
                  ejecutivos={ejecutivos}
                  periodos={periodos}

                  selectedVendedorId={selectedVendedorId}
                  onVendedorChange={setSelectedVendedorId}

                  selectedPeriodoId={selectedPeriodoId}
                  onPeriodoChange={setSelectedPeriodoId}
                />

                <Dashboard
                  darkMode={darkMode}
                  ventas={ventas}
                  loadingVentas={loadingVentas}
                  selectedVendedorId={selectedVendedorId}
                  selectedPeriodoId={selectedPeriodoId}
                  ejecutivos={ejecutivos}
                  ppto={ppto}
                />
              </>
            }
          />

          <Route
            path="/general"
            element={<DashboardGen 
                        darkMode={darkMode}
                    />}
          />

        </Routes>

      </div>

    </BrowserRouter>

  );
}

export default App;
import PerfilCard from './PerfilCard';
import KPICentral from './KPICentral';
import GaugeIndicators from './GaugeIndicators';
import TopClientes from './TopClientes';
import GraficaPrincipal from './GraficaPrincipal';
import VentasPorProducto from './VentasPorProducto';

export default function Dashboard({ darkMode, ventas, loadingVentas, selectedVendedorId, selectedPeriodoId, ejecutivos, ppto }) {

    return (
        <div className={`w-11/12 mx-auto mt-2 shadow-lg rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
            <div className="grid grid-cols-12 gap-2">
                <div className="col-span-3">
                    <PerfilCard ejecutivos={ejecutivos} selectedVendedorId={selectedVendedorId} />
                </div>

                <div className="col-span-3">
                    <KPICentral 
                        ppto={ppto}
                        ventas={ventas}
                        selectedPeriodoId={selectedPeriodoId}
                    />
                </div>

                <div className="col-span-2">
                    <GaugeIndicators
                        darkMode={darkMode}
                        ppto={ppto}
                        ventas={ventas}
                        selectedPeriodoId={selectedPeriodoId}
                    />
                </div>

                <div className="col-span-4">
                    <TopClientes 
                        ventas={ventas}
                        selectedPeriodoId={selectedPeriodoId}
                    />
                </div>
            </div>

            <div className="grid grid-cols-12 gap-2 mt-2 pb-2">

                <div className="col-span-9">
                    <GraficaPrincipal 
                        ventas={ventas}
                        selectedPeriodoId={selectedPeriodoId}
                    />
                </div>

                <div className="col-span-3">
                    <VentasPorProducto
                        ventas={ventas}
                        selectedPeriodoId={selectedPeriodoId}
                        selectedVendedorId={selectedVendedorId}
                    />
                </div>
            </div>
        </div>
    );
}

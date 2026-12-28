import { useState, useEffect } from 'react';
import { getPeriodos } from '../../services/periodos_services';
import { getVentasResumenPeriodo } from '../../services/ventas_services';
import { getPPTO_Periodo } from '../../services/ppto_services'

import HeaderGeneral from './HeaderGeneral';
import Indicadores from './Indicadores';
import PanelesInferiores from './PanelesInferiores';

export default function DashboardGen({ darkMode }) {


    const [periodos, setPeriodos] = useState([]);
    const [selectedPeriodo, setSelectedPeriodo] = useState('');
    const [resumen, setResumen] = useState([]);
    const [loadingResumen, setLoadingResumen] = useState(false);
    const [ppto, setPpto] = useState([]);
    const [loadingPpto, setLoadingPpto] = useState(false);

    useEffect(() => {
        getPeriodos()
            .then((data) => setPeriodos(data))
            .catch(() => setPeriodos([]));
    }, []);

    useEffect(() => {
        if (!selectedPeriodo) {
            setResumen([]);
            setPpto([]);
            return;
        }

        setLoadingResumen(true);
        getVentasResumenPeriodo(selectedPeriodo)
            .then((data) => setResumen(data))
            .catch(() => setResumen([]))
            .finally(() => setLoadingResumen(false));

        setLoadingPpto(true);
        getPPTO_Periodo(selectedPeriodo)
            .then((data) => setPpto(data))
            .catch(() => setPpto([]))
            .finally(() => setLoadingPpto(false));
    }, [selectedPeriodo]);

    return (
        <div className="min-h-screen bg-slate-300 dark:bg-gray-900">
            <div className="w-11/12 mx-auto py-4 space-y-4">
                <HeaderGeneral
                    periodos={periodos}
                    selectedPeriodo={selectedPeriodo}
                    onPeriodoChange={setSelectedPeriodo}
                />
                <Indicadores
                    periodos={periodos}
                    resumen={resumen}
                    loadingResumen={loadingResumen}
                    ppto={ppto}
                    loadingPpto={loadingPpto}
                    darkMode={darkMode}
                />
                <PanelesInferiores
                    resumen={resumen}
                    darkMode={darkMode}
                    ppto={ppto}

                />
            </div>
        </div>
    );
}

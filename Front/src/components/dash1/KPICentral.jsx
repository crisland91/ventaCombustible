export default function KPICentral({ ventas, ppto, selectedPeriodoId }) {
        
    const anioActual = new Date().getFullYear();
    const mesActual = new Date().getMonth() + 1;
    const periodoActual = anioActual * 100 + mesActual;

    const ventas_periodo_actual = 0

    const totalCantidad = ventas.reduce(
        (total, venta) => total + Number( (venta.cantidad)/1000 || 0),
        0
    );

    const pptoData = ppto?.[0] ?? {}

    const ppto_mensual = (Number(pptoData.PPTO || 0) / 1000).toFixed(2)
    const periodo = pptoData.Periodo
    const esPeriodoActual = periodo === periodoActual;

    const calcularPeriodoAnterior = (periodoRef) => {
        if (!periodoRef) return null;
        const anio = Math.floor(Number(periodoRef) / 100);
        const mes = Number(periodoRef) % 100;
        return mes === 1
            ? (anio - 1) * 100 + 12
            : anio * 100 + (mes - 1);
    };

    const periodoSeleccionado = Number(selectedPeriodoId) || periodo;
    const periodoAnterior = calcularPeriodoAnterior(periodoSeleccionado);

    
    const ventasActuales = ventas
            .filter((venta) => Number(venta.periodo) == selectedPeriodoId)
            .reduce((total, venta) => total + Number(venta.cantidad || 0), 0) / 1000;



    const ventaMesAnterior = periodoAnterior == null
        ? 0
        : ventas
            .filter((venta) => Number(venta.periodo) === periodoAnterior)
            .reduce((total, venta) => total + Number(venta.cantidad || 0), 0) / 1000;

    const ventaMesAnterior_format = ventaMesAnterior.toFixed(2);

    let ppto_value = 0

    if (esPeriodoActual){
        const ppto_aux = Number(pptoData.PPTO_Diario || 0) / 1000;
        ppto_value = ppto_aux.toFixed(2)
    }else{
        const ppto_aux = Number(pptoData.PPTO || 0) / 1000;
        ppto_value = ppto_aux.toFixed(2)
    }

    const var_mes_anterior_porc = ( ventasActuales / ventaMesAnterior ) * 100
    return (
        <div className="grid grid-cols-4 gap-1 h-full bg-green">

            <div className="col-span-4 h-32 bg-yellow-300 dark:bg-yellow-600 rounded-xl boxShadow flex flex-col justify-center items-center">

                <span className="text-2xl font-bold dark:text-white">
                    {ventasActuales.toLocaleString("es-MX")}
                </span>

                <span className="text-sm dark:text-white">
                    M3
                </span>

            </div>

            <div className="col-span-2 h-24 bg-gray-100 dark:bg-gray-700 rounded-xl boxShadow flex flex-col justify-center items-center">
                <span className="text-2xl font-semibold dark:text-white">
                    { ppto_value }
                </span>
                <span className="text-sm dark:text-gray-300">
                    PPTO Acumulado
                </span>
            </div>

            <div className="col-span-2 h-24 bg-gray-100 dark:bg-gray-700 rounded-xl boxShadow flex flex-col justify-center items-center">
                <span className="text-2xl font-semibold dark:text-white">
                    { ppto_mensual }  
                </span>
                <span className="text-sm dark:text-gray-300">
                    PPTO Mensual
                </span>
            </div>

            <div className="col-span-2 h-24 bg-gray-100 dark:bg-gray-700 rounded-xl boxShadow flex flex-col justify-center items-center">
                <span className="text-2xl font-semibold dark:text-white">
                    {ventaMesAnterior_format.toLocaleString("es-MX")}
                </span>
                <span className="text-sm dark:text-gray-300">
                    Mes anterior acumulado
                </span>
            </div>

            <div className="col-span-2 h-24 bg-gray-100 dark:bg-gray-700 rounded-xl boxShadow flex flex-col justify-center items-center">
                <span className="text-2xl font-semibold text-green-700 dark:text-green-400">
                    {var_mes_anterior_porc.toLocaleString("es-MX", {
                        minimumFractionDigits: 1,
                        maximumFractionDigits: 1
                    })}%
                </span>
                <span className="text-sm dark:text-gray-300">
                    Var % vs mes anterior
                </span>
            </div>

        </div>
    );
}
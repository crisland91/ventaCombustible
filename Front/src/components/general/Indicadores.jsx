import KpiCard from './KpiCard';
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
} from 'chart.js';
import annotationPlugin from 'chartjs-plugin-annotation';
import { Doughnut } from 'react-chartjs-2';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

ChartJS.register(ArcElement, Tooltip, Legend, annotationPlugin);


export default function Indicadores({ periodos, resumen, loadingResumen, ppto, loadingPpto, darkMode }) {

    const ventasActuales = resumen?.ventas_actuales || [];
    const ventasAnteriores = resumen?.ventas_anteriores || [];

    const totalCantidad = (ventasActuales.reduce(
        (acumulado, item) => acumulado + (Number(item.cantidad) || 0),
        0
    ) / 1000).toFixed(2);

    const totalCantidadAnterior = (ventasAnteriores.reduce(
        (acumulado, item) => acumulado + (Number(item.cantidad) || 0),
        0
    ) / 1000).toFixed(2);

    const pptoData = Array.isArray(ppto) ? ppto : [];

    const periodoActual = new Date().getFullYear() * 100 + (new Date().getMonth() + 1);
    const periodoSeleccionado = Number(pptoData[0]?.Periodo);
    const esPeriodoActual = periodoSeleccionado === periodoActual;
    const diasTranscurridos = new Date().getDate();

    const ppto_acumulado = pptoData.reduce((total, fila) => {
        const pptoDiario = Number(fila.PPTO_Diario) || 0;
        const dias = esPeriodoActual
            ? diasTranscurridos
            : (Number(fila.DiasPeriodo) || 0);
        return (total + pptoDiario * dias);
    }, 0) / 1000;

    const ppto_acumulado_new = ppto_acumulado.toFixed(2)

    const ppto_mensual = (pptoData.reduce(
        (total, fila) => total + (Number(fila.PPTO) || 0),
        0
    ) / 1000).toFixed(2);

    const sumaActual = ventasActuales.reduce(
        (acumulado, item) => acumulado + (Number(item.cantidad) || 0),
        0
    );
    const sumaAnterior = ventasAnteriores.reduce(
        (acumulado, item) => acumulado + (Number(item.cantidad) || 0),
        0
    );
    const varVsMesAnterior = sumaAnterior
        ? (((sumaActual - sumaAnterior) / sumaAnterior) * 100).toFixed(2)
        : '0.00';

    const formato = (valor) =>
        Number(valor).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        });

    const esVarPositiva = Number(varVsMesAnterior) >= 0;

    const datosKpi = [
    { titulo: 'PPTO Acumulado', valor: formato(ppto_acumulado_new) },
    { titulo: 'PPTO Mensual', valor: formato(ppto_mensual) },
    { titulo: 'Mes Anterior', valor: formato(totalCantidadAnterior) },
    { titulo: 'Var % vs Mes Anterior', valor: `${formato(varVsMesAnterior)}%`, color: esVarPositiva ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400' },
];

    const alcance = ppto_acumulado
        ? Math.min(Number(totalCantidad) / ppto_acumulado, 1) * 100
        : 0;
    const alcanceTotal = Number(ppto_mensual)
        ? Math.min(Number(totalCantidad) / Number(ppto_mensual), 1) * 100
        : 0;

    const getGaugeColor = (value) => {
        if (value < 80) return darkMode ? '#ef4444' : '#dc2626';
        if (value < 100) return darkMode ? '#facc15' : '#eab308';
        return darkMode ? '#4ade80' : '#004209';
    };

    const gaugeColor1 = getGaugeColor(alcance);
    const gaugeColor2 = getGaugeColor(alcanceTotal);

    const data1 = {
        datasets: [
            {
                data: [alcance, 100 - alcance],
                backgroundColor: [gaugeColor1, darkMode ? '#4b5563' : '#858585'],
                borderWidth: 1,
            },
        ],
    };

    const options1 = {
        rotation: -90,
        circumference: 180,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
            legend: false,
            tooltip: {
                callbacks: {
                    label: (context) => `${context.raw.toFixed(1)}%`,
                },
            },
            annotation: {
                annotations: {
                    centerText: {
                        type: 'doughnutLabel',
                        yAdjust: 20,
                        content: [`${alcance.toFixed(1)}%`],
                        font: [{ size: 24, weight: '700', fontFamily: 'Manrope' }],
                        color: [gaugeColor1],
                    },
                },
            },
        },
    };

    const data2 = {
        datasets: [
            {
                data: [alcanceTotal, alcanceTotal > 100 ? 0 : 100 - alcanceTotal],
                backgroundColor: [gaugeColor2, darkMode ? '#4b5563' : '#858585'],
                borderWidth: 1,
            },
        ],
    };

    const options2 = {
        rotation: -90,
        circumference: 180,
        maintainAspectRatio: false,
        cutout: '60%',
        plugins: {
            legend: false,
            tooltip: {
                callbacks: {
                    label: (context) => `${context.raw.toFixed(1)}%`,
                },
            },
            annotation: {
                annotations: {
                    centerText: {
                        type: 'doughnutLabel',
                        yAdjust: 20,
                        content: [`${alcanceTotal.toFixed(1)}%`],
                        font: [{ size: 24, weight: '700', fontFamily: 'Manrope' }],
                        color: [gaugeColor2],
                    },
                },
            },
        },
    };

    const ventasPorEjecutivo = ventasActuales.reduce((acc, item) => {
        const id = String(item.id_ejecutivo ?? '');
        const nombre = item.ejecutivo || id || 'Sin ejecutivo';
        if (!acc[id]) acc[id] = { nombre, ventaAcumulada: 0 };
        acc[id].ventaAcumulada += Number(item.cantidad) || 0;
        return acc;
    }, {});

    const pptoPorEjecutivo = pptoData.reduce((acc, fila) => {
        const id = String(fila.Id_ejecutivo ?? '');
        const nombre = fila.Ejecutivo || id || 'Sin ejecutivo';
        if (!acc[id]) acc[id] = { nombre, pptoTotal: 0 };
        const pptoDiario = Number(fila.PPTO_Diario) || 0;
        const dias = esPeriodoActual
            ? diasTranscurridos
            : (Number(fila.DiasPeriodo) || 0);
        acc[id].pptoTotal += pptoDiario * dias;
        return acc;
    }, {});

    const idsEjecutivos = [...new Set([
        ...Object.keys(ventasPorEjecutivo),
        ...Object.keys(pptoPorEjecutivo),
    ])];

    const categoriasEjecutivos = [];
    const serieVentas = [];
    const seriePpto = [];
    const serieDif = [];

    idsEjecutivos.forEach((id) => {
        const venta = ventasPorEjecutivo[id];
        const presupuesto = pptoPorEjecutivo[id];
        const nombre =
            (venta?.nombre && venta.nombre !== String(id) ? venta.nombre : presupuesto?.nombre) ||
            id;

        const ventaM3 = (venta?.ventaAcumulada || 0) / 1000;
        const pptoM3 = (presupuesto?.pptoTotal || 0) / 1000;
        const difPct = pptoM3 ? ((ventaM3 - pptoM3) / pptoM3) * 100 : 0;

        categoriasEjecutivos.push(nombre);
        serieVentas.push(Number(ventaM3.toFixed(2)));
        seriePpto.push(Number(pptoM3.toFixed(2)));
        serieDif.push(Number(difPct.toFixed(2)));
    });

    const isDark = darkMode;

    const barOptions = {
        chart: {
            type: 'column',
            backgroundColor: isDark ? '#1f2937' : 'white',
            style: { fontFamily: 'Manrope, sans-serif' },
            height: 280,
        },
        title: {
            text: 'Ventas vs PPTO por Ejecutivo',
            align: 'center',
            style: { fontSize: '14px', fontWeight: 'bold', color: isDark ? '#ffffff' : '#000000' },
        },
        xAxis: {
            categories: categoriasEjecutivos,
            labels: { style: { fontSize: '10px', fontWeight: 'bold', color: isDark ? '#ffffff' : '#000000' } },
            lineColor: isDark ? '#4b5563' : '#e5e7eb',
            tickColor: isDark ? '#4b5563' : '#e5e7eb',
        },
        yAxis: [
            {
                title: { text: '' },
                gridLineColor: isDark ? '#4b5563' : '#A8ABB3',
                labels: { style: { color: isDark ? '#ffffff' : '#000000' } },
            },
            {
                title: { text: '%' },
                opposite: true,
                gridLineWidth: 0,
                labels: { style: { color: isDark ? '#ffffff' : '#000000' } },
            },
        ],
        plotOptions: {
            column: {
                dataLabels: {
                    enabled: true,
                    format: '{point.y:.2f}',
                    style: { color: isDark ? '#ffffff' : '#000000' },
                },
                enableMouseTracking: true,
            },
            line: {
                dataLabels: {
                    enabled: true,
                    format: '{point.y:.1f}%',
                    style: { color: isDark ? '#ffffff' : '#000000' },
                },
                enableMouseTracking: true,
            },
        },
        tooltip: {
            pointFormat: '<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.y:.2f}</b><br/>',
        },
        series: [
            { name: 'Ventas', type: 'column', data: serieVentas, color: isDark ? '#f97316' : '#1e3a8a' },
            { name: 'PPTO', type: 'column', data: seriePpto, color: isDark ? '#34d399' : '#047857' },
            { name: 'Dif %', type: 'line', data: serieDif, yAxis: 1, color: isDark ? '#fbbf24' : '#d97706', lineWidth: 2 },
        ],
        legend: {
            enabled: true,
            align: 'center',
            verticalAlign: 'top',
            layout: 'horizontal',
            itemStyle: {
                color: isDark ? '#ffffff' : '#000000',
                fontWeight: 'bold',
            },
        },
        credits: { enabled: false },
    };


    return (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2">

            {/* Columna izquierda */}
            <div className="lg:col-span-1 flex flex-col gap-2 h-full">

                <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm p-5">
                    <p className="text-2xl font-semibold text-slate-900 dark:text-white text-center">
                        {loadingResumen ? '...' : formato(totalCantidad)}
                    </p>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 text-center">
                        M3 Acumulados
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-2 flex-1">
                    {datosKpi.map((kpi) => (
                        <KpiCard
                            key={kpi.titulo}
                            titulo={kpi.titulo}
                            valor={kpi.valor}
                            color={kpi.color}
                        />
                    ))}
                </div>

            </div>

            {/* Columna central */}
            <div className="lg:col-span-1 flex flex-col gap-2">

                <div className="h-36 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm p-1 flex flex-col justify-center items-center">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                        Alcance vs PPTO Acumulado
                    </p>
                    <div className="w-full flex-1 min-h-0">
                        <Doughnut data={data1} options={options1} />
                    </div>
                </div>

                <div className="h-36 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm  flex flex-col justify-center items-center">
                    <p className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                        Alcance vs PPTO Mensual
                    </p>
                    <div className="w-full flex-1 min-h-0">
                        <Doughnut data={data2} options={options2} />
                    </div>
                </div>

            </div>

            {/* Columna derecha */}
            <div className="lg:col-span-2 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm flex flex-col">
                <div className="h-[280px]">
                    <HighchartsReact highcharts={Highcharts} options={barOptions} />
                </div>
            </div>

        </div>
    );
}

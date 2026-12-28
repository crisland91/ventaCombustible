import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const MESES = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

const parseFecha = (fecha) => {
    if (!fecha) return null;

    if (typeof fecha === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(fecha)) {
        const [dd, mm, yyyy] = fecha.split('/').map(Number);
        return new Date(yyyy, mm - 1, dd);
    }

    const d = new Date(fecha);
    return isNaN(d.getTime()) ? null : d;
};

const formatearFecha = (fecha) => {
    const d = parseFecha(fecha);
    if (!d) return fecha;

    const dd = String(d.getDate()).padStart(2, '0');
    const mm = MESES[d.getMonth()];
    return `${dd}-${mm}`;
};

export default function PanelesInferiores({ resumen, darkMode, ppto }) {

    const ventasActuales = resumen?.ventas_actuales || [];
    const isDark = darkMode;

    const pptoData = Array.isArray(ppto) ? ppto : [];
    const totalPpto = pptoData.reduce(
        (total, fila) => total + (Number(fila.PPTO_Diario) || 0),
        0
    ) / 1000;

    const porFecha = ventasActuales.reduce((acc, item) => {
        const fecha = item.fecha_emision;
        if (!fecha) return acc;
        acc[fecha] = (acc[fecha] || 0) + Number(item.cantidad || 0) / 1000;
        return acc;
    }, {});

    const fechasOrdenadas = Object.keys(porFecha).sort((a, b) => {
        const fa = parseFecha(a);
        const fb = parseFecha(b);
        return (fa ? fa.getTime() : 0) - (fb ? fb.getTime() : 0);
    });

    const categorias = fechasOrdenadas.map((fecha) => formatearFecha(fecha));
    const datos = fechasOrdenadas.map((fecha) => Number(porFecha[fecha].toFixed(2)));
    const datosPpto = categorias.map(() => Number(totalPpto.toFixed(2)));

    const options = {
        chart: {
            type: 'line',
            backgroundColor: isDark ? '#1f2937' : 'white',
            style: { fontFamily: 'Manrope, sans-serif' },
            height: 288,
        },
        title: { text: null },
        xAxis: {
            categories: categorias,
            labels: { style: { fontSize: '10px', fontWeight: 'bold', color: isDark ? '#ffffff' : '#000000' } },
            lineColor: isDark ? '#4b5563' : '#e5e7eb',
            tickColor: isDark ? '#4b5563' : '#e5e7eb',
        },
        yAxis: {
            title: { text: 'M3' },
            gridLineColor: isDark ? '#4b5563' : '#A8ABB3',
            labels: { style: { color: isDark ? '#ffffff' : '#000000' } },
        },
        plotOptions: {
            line: {
                dataLabels: {
                    enabled: true,
                    format: '{point.y:.2f}',
                    style: { color: isDark ? '#ffffff' : '#000000' },
                },
                enableMouseTracking: true,
            },
        },
        tooltip: {
            pointFormat: '<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.y:.2f}</b><br/>',
        },
        series: [
            {
                name: 'Ventas',
                data: datos,
                color: isDark ? '#f97316' : '#1e3a8a',
                lineWidth: 3,
            },
            {
                name: 'Presupuesto',
                data: datosPpto,
                color: isDark ? '#34d399' : '#047857',
                lineWidth: 2,
            },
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
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

            {/* Panel izquierdo 60% */}
            <div className="lg:col-span-3 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm p-1">
                <p className="text-sm text-center font-semibold text-slate-900 dark:text-white py-2">
                    Ventas por dia
                </p>

                <div id="cont_grafica_lineas" className="mt-4 h-72">
                    <HighchartsReact highcharts={Highcharts} options={options} />
                </div>
            </div>

            {/* Panel derecho 40% */}
            <div id="cont_vta_prod" className="lg:col-span-2 bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm p-5">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Venta por producto
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Información complementaria del periodo.
                </p>

                <div className="mt-4 flex flex-col gap-3">
                    <div className="rounded-lg bg-slate-50 dark:bg-gray-700 px-4 py-3">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Total facturado</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">$3.84M</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-gray-700 px-4 py-3">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Pedidos activos</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">132</p>
                    </div>
                    <div className="rounded-lg bg-slate-50 dark:bg-gray-700 px-4 py-3">
                        <p className="text-xs text-slate-500 dark:text-slate-400">Satisfacción</p>
                        <p className="text-lg font-bold text-slate-900 dark:text-white">4.7 / 5</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

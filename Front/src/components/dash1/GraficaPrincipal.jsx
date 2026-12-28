import React from 'react';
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
    if (!fecha) return '';

    let d;
    if (typeof fecha === 'string' && /^\d{2}\/\d{2}\/\d{4}$/.test(fecha)) {
        const [dd, mm, yyyy] = fecha.split('/').map(Number);
        d = new Date(yyyy, mm - 1, dd);
    } else {
        d = new Date(fecha);
    }

    if (isNaN(d.getTime())) return fecha;

    const dd = String(d.getDate()).padStart(2, '0');
    const mm = MESES[d.getMonth()];
    const yy = String(d.getFullYear()).slice(-2);
    return `${dd}-${mm}-${yy}`;
};

const getOptions = (isDark, categorias, datos) => ({
    chart: {
        type: 'line',
        backgroundColor: isDark ? '#1f2937' : 'white',
        style: {
            fontFamily: 'Manrope, sans-serif'
        }
    },
    title: {
        text: 'M3 por dia',
        align: 'left',
        style: {
            fontSize: '16px',
            fontWeight: 'bold',
            color: isDark ? '#ffffff' : '#000000'
        }
    },
    xAxis: {
        categories: categorias,
        labels: {
            rotation: 0,
            style: {
                fontSize: '10px',
                fontWeight: "bold",
                color: isDark ? '#ffffff' : '#000000'
            }
        },
        lineColor: isDark ? '#4b5563' : '#e5e7eb',
        tickColor: isDark ? '#4b5563' : '#e5e7eb'
    },
    yAxis: {
        title: {
            text: ''
        },
        // gridLineColor: isDark ? '#4b5563' : '#e5e7eb',
        gridLineColor: isDark ? '#4b5563' : '#A8ABB3',
        labels: {
            style: {
                color: isDark ? '#ffffff' : '#000000'
            }
        }
    },
    plotOptions: {
        line: {
            dataLabels: {
                enabled: true,
                format: '{point.y:.2f}',
                style: {
                    color: isDark ? '#ffffff' : '#000000'
                }
            },
            enableMouseTracking: true
        }
    },
    tooltip: {
        pointFormat: '<span style="color:{point.color}">\u25CF</span> {series.name}: <b>{point.y:.2f}</b><br/>'
    },
    series: [{
        name: 'Ventas',
        data: datos,
        color: isDark ? '#f97316' : '#1e3a8a',
        lineWidth: 3
    }],
    legend: {
        enabled: false
    }
});

export default function GraficaPrincipal(  { ventas, selectedPeriodoId } ) {
    const isDark = document.documentElement.classList.contains('dark');

    const porFecha = ventas
        .filter((venta) => Number(venta.periodo) == selectedPeriodoId)
        .reduce((acc, venta) => {
            const fecha = venta.fecha_emision;
            if (!fecha) return acc;
            acc[fecha] = (acc[fecha] || 0) + Number(venta.cantidad || 0) / 1000;
            return acc;
        }, {});

    const fechasOrdenadas = Object.keys(porFecha).sort((a, b) => {
        const fa = parseFecha(a);
        const fb = parseFecha(b);
        return (fa ? fa.getTime() : 0) - (fb ? fb.getTime() : 0);
    });
    const categorias = fechasOrdenadas.map((fecha) => formatearFecha(fecha));
    const datos = fechasOrdenadas.map((fecha) => porFecha[fecha]);

    const options = getOptions(isDark, categorias, datos);
    
    return (
        <div className="h-72 bg-white dark:bg-gray-800 rounded-xl boxShadow p-1 flex flex-col">
            <HighchartsReact highcharts={Highcharts} options={options} />
        </div>
    );
}
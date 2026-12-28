import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const getOptions = (isDark, categorias, datos) => ({
    chart: {
        type: 'column',
        backgroundColor: isDark ? '#1f2937' : 'white',
        style: {
            fontFamily: 'Manrope, sans-serif'
        }
    },
    title: {
        text: 'Ventas por producto',
        align: 'center',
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
                fontWeight: 'bold',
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
        gridLineColor: isDark ? '#4b5563' : '#A8ABB3',
        labels: {
            style: {
                color: isDark ? '#ffffff' : '#000000'
            }
        }
    },
    plotOptions: {
        column: {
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
        name: 'Cantidad',
        data: datos,
        color: isDark ? '#f97316' : '#1e3a8a'
    }],
    legend: {
        enabled: false
    }
});

export default function VentasPorProducto({ ventas, selectedPeriodoId, selectedVendedorId }) {
    const isDark = document.documentElement.classList.contains('dark');

    const porProducto = ventas
        .filter((venta) =>
            Number(venta.periodo) == selectedPeriodoId &&
            Number(venta.id_ejecutivo) == selectedVendedorId
        )
        .reduce((acc, venta) => {
            const producto = venta.producto?.trim();
            if (!producto) return acc;
            acc[producto] = (acc[producto] || 0) + Number(venta.cantidad || 0) / 1000;
            return acc;
        }, {});

    const productos = Object.keys(porProducto);
    const datos = productos.map((producto) => porProducto[producto]);

    const options = getOptions(isDark, productos, datos);

    return (
        <div className="h-72 bg-white dark:bg-gray-800 rounded-xl boxShadow p-1 flex flex-col">
            <HighchartsReact highcharts={Highcharts} options={options} />
        </div>
    );
}

import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend

} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend, annotationPlugin);


export default function GaugeIndicators({ darkMode, ppto, ventas, selectedPeriodoId }) {


    const percentage = Math.min(90.2 / 100, 1) * 100;
    const textColor = darkMode ? "#ffffff" : "#000000";

    
    const pptoData = ppto?.[0] ?? {} 
    const pptoMensual = ppto?.[0]?.PPTO ?? 0;
    
    const anioActual = new Date().getFullYear();
    const mesActual = new Date().getMonth() + 1;
    const periodoActual = anioActual * 100 + mesActual;

    const periodo = pptoData.Periodo
    const esPeriodoActual = periodo === periodoActual;

    let ppto_value = 0

    if (esPeriodoActual){
        const ppto_aux = Number(pptoData.PPTO_Diario || 0) / 1000;
        ppto_value = ppto_aux.toFixed(2)
    }else{
        const ppto_aux = Number(pptoData.PPTO || 0) / 1000;
        ppto_value = ppto_aux.toFixed(2)
    }



    const ventasActuales = ventas
            .filter((venta) => Number(venta.periodo) == selectedPeriodoId)
            .reduce((total, venta) => total + Number(venta.cantidad || 0), 0) / 1000;


    const alcance = Math.min(ventasActuales / ppto_value, 1) * 100;
    const alcanceTotal = Math.min( ventasActuales / (pptoMensual/1000) ) * 100

    const limiti_Gauge2 = alcanceTotal > 100 ? 0 : (100 - alcanceTotal)

    console.log(alcanceTotal)
    console.log(limiti_Gauge2)
    

    const getGaugeColor = (value) => {
        if (value < 80) return darkMode ? "#ef4444" : "#dc2626";
        if (value < 100) return darkMode ? "#facc15" : "#eab308";
        return darkMode ? "#4ade80" : "#004209";
    };

    const gaugeColor1 = getGaugeColor(alcance);
    const gaugeColor2 = getGaugeColor(alcanceTotal);



    const data1 = {
        datasets: [
            {
                data: [alcance, 100 - alcance],
                backgroundColor: [gaugeColor1, darkMode ? "#4b5563" : "#858585"],
                borderWidth: 1,
            },
        ],
    };

    const options1 = {
        rotation: -90,
        circumference: 180,
        aspectRatio: 2,
        cutout: "60%",
        plugins: {
            legend: false,
            tooltip: {
                callbacks: {
                    label: function (context) {
                        const value = context.raw;
                        return `${value.toFixed(1)}%`;
                    }
                }
            },
            annotation: {
                annotations: {
                    centerText: {
                        type: "doughnutLabel",
                        yAdjust: 20,
                        content: [
                            `${alcance.toFixed(1)}%`
                        ],
                        font: [
                            { size: 100, weight: "700", fontFamily: "Manrope" }
                        ],
                        color: [
                            gaugeColor1,
                        ],
                    },
                },
            },
        },
    };




    const data2 = {
        datasets: [
            {
                data: [alcanceTotal, limiti_Gauge2],
                backgroundColor: [gaugeColor2, darkMode ? "#4b5563" : "#858585"],
                borderWidth: 1,
            },
        ],
    };
    
    const options2 = {
        rotation: -90,
        circumference: 180,
        aspectRatio: 2,
        cutout: "60%",
        plugins: {
            legend: false,
            tooltip: {
                callbacks: {
                    label: function (context) {
                        const value = context.raw;
                        return `${value.toFixed(1)}%`;
                    }
                }
            },
            annotation: {
                annotations: {
                    centerText: {
                        type: "doughnutLabel",
                        yAdjust: 20,
                        content: [
                            `${alcanceTotal.toFixed(1)}%`
                        ],
                        font: [
                            { size: 100, weight: "700", fontFamily: "Manrope" }
                        ],
                        color: [
                            gaugeColor2,
                        ],
                    },
                },
            },
        },
    };


    return (
        <div className="flex flex-col gap-2 h-full">
            <div className="h-40 bg-white dark:bg-gray-800 rounded-xl boxShadow p-4 flex flex-col justify-center items-center">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">
                    Alcance vs PPTO Acumulado
                </h3>
                <Doughnut data={data1} options={options1} />
            </div>
            <div className="h-40 bg-white dark:bg-gray-800 rounded-xl boxShadow p-4 flex flex-col justify-center items-center">
                <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-2">
                    Alcance vs PPTO Mensual
                </h3>
                <Doughnut data={data2} options={options2} />
            </div>
        </div>
    );
}

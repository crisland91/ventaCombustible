const formatearPeriodo = (periodo) => {
    if (!periodo) return '';

    const valor = String(periodo);
    const anio = valor.slice(0, 4);
    const mes = Number(valor.slice(4, 6));

    const meses = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre',
    ];

    const nombreMes = meses[mes - 1] || valor.slice(4, 6);

    return `${nombreMes}-${anio}`;
};

export default function HeaderGeneral({ periodos = [], selectedPeriodo, onPeriodoChange }) {

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">

            <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm p-2 flex flex-col justify-center">
                <h1 className="text-2xl font-semibold text-slate-900 dark:text-white">
                    Resultados general
                </h1>
            </div>

            <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm p-2">
                {/* <p className="text-sm font-semibold text-slate-900 dark:text-white">
                    Filtros generales
                </p> */}
                <div className="mt-3 grid grid-cols-2 gap-3">

                    <div className="flex flex-col">
                        <label className="mb-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                            Periodo
                        </label>
                        <select
                            value={selectedPeriodo}
                            onChange={(event) => onPeriodoChange(event.target.value)}
                            className="rounded-lg border border-slate-200 dark:border-gray-600 bg-white dark:bg-gray-800 px-3 py-2 text-sm text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option value="" disabled>
                                Seleccionar periodo
                            </option>
                            {periodos.map((periodo) => (
                                <option key={periodo.id} value={periodo.periodo}>
                                    {formatearPeriodo(periodo.periodo)}
                                </option>
                            ))}
                        </select>
                    </div>

                </div>
            </div>

        </div>
    );
}

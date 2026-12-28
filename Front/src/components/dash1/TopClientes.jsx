export default function TopClientes({ ventas, selectedPeriodoId }) {

    const clientes = Object.values(
        ventas
            .filter((venta) => Number(venta.periodo) == selectedPeriodoId)
            .reduce((acc, venta) => {
                const nombre = venta.cliente?.trim();
                const producto = venta.producto?.trim();
                if (!nombre) return acc;

                const key = `${nombre}__${producto}`;
                acc[key] = acc[key] || { nombre, producto, m3Vendidos: 0 };
                acc[key].m3Vendidos += Number(venta.cantidad || 0) / 1000;
                return acc;
            }, {})
    )
        .sort((a, b) => b.m3Vendidos - a.m3Vendidos)
        .slice(0, 20);

    return (
        <div className="h-[328px] bg-white dark:bg-gray-800 rounded-xl boxShadow p-4 overflow-hidden flex flex-col">
            <h3 className="font-semibold mb-2 text-center dark:text-white">Top Clientes</h3>
            <div className="overflow-y-auto flex-1 rounded-lg">
                <table className="w-full text-sm table-fixed">
                    <thead className="bg-green-600 text-white">
                        <tr>
                            <th className="py-2 px-2 text-center font-semibold w-[40%]">Cliente</th>
                            <th className="py-2 px-2 text-center font-semibold w-[35%]">Producto</th>
                            <th className="py-2 px-2 text-center font-semibold w-[25%]">M3 Vend</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clientes.map((cliente, index) => (
                            <tr key={index} className={`border-b ${index % 2 === 0 ? 'bg-white dark:bg-gray-800' : 'bg-gray-200 dark:bg-gray-600'} hover:bg-gray-300 dark:hover:bg-gray-500`}>
                                <td className="py-2 px-2 text-center dark:text-white">{cliente.nombre}</td>
                                <td className="py-2 px-2 text-center dark:text-white">{cliente.producto}</td>
                                <td className="py-2 px-2 text-center dark:text-white">{cliente.m3Vendidos.toLocaleString('es-MX')}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

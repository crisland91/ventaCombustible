import KPIDerecha from './KPIDerecha';

export default function ClientesNuevos() {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-xl boxShadow p-4 flex flex-col justify-between h-48">

            <div className="uno">
                <h3 className="font-semibold mb-2 dark:text-white">Clientes Nuevos</h3>
            </div>

            <div className="overflow-y-auto flex-1 rounded-lg overflow-hidden">
                <table className="w-full text-sm">
                    <thead className="bg-green-600 text-white">
                        <tr>
                            <th className="py-2 px-2 text-center font-semibold">Cliente</th>
                            <th className="py-2 px-2 text-center font-semibold">M3 Vend</th>
                        </tr>
                    </thead>
                    <tbody> 
                        <tr className="border-b bg-white dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700">
                            <td className="py-2 px-2 text-center dark:text-white">Fabrica de jabones</td>
                            <td className="py-2 px-2 text-center dark:text-white">12</td>
                        </tr>

                        <tr  className="border-b bg-gray-100 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600">
                            <td className="py-2 px-2 text-center dark:text-white">COMEX</td>
                            <td className="py-2 px-2 text-center dark:text-white">8</td>
                        </tr>
                    </tbody>
                </table>
            </div>

        </div>
    );
}
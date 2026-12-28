export default function KPIDerecha() {
    return (
        <div className="grid grid-cols-2 gap-4 h-24">
            <div className="h-20 bg-white dark:bg-gray-800 rounded-xl boxShadow p-4 flex flex-col justify-center items-center">
                <span className="font-bold text-sm text-center dark:text-white">Clientes nuevos</span>
                <span className="font-semibold text-sm dark:text-white">2</span>
            </div>
            <div className="h-20 bg-white dark:bg-gray-800 rounded-xl boxShadow p-4 flex flex-col justify-center items-center">
                <span className="font-bold text-sm text-center dark:text-white">Ventes Ctes nuevos</span>
                <span className="font-semibold text-sm dark:text-white">20</span>
            </div>
        </div>
    );
}

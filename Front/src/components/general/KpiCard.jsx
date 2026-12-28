export default function KpiCard({ titulo, valor, color = 'text-slate-900 dark:text-white' }) {

    return (
        <div className="bg-white dark:bg-gray-800 border border-slate-200 dark:border-gray-700 rounded-xl shadow-sm p-4 flex flex-col justify-between">
            <p className={`text-2xl font-bold text-center ${color}`}>
                {valor}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400 text-center">
                {titulo}
            </p>
        </div>
    );
}

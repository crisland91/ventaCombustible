export default function KPIBox({ children, className = '' }) {
    return (
        <div className={`bg-gray-100 dark:bg-gray-700 rounded-xl shadow-lg p-4 flex flex-col justify-center items-center ${className}`}>
            {children}
        </div>
    );
}

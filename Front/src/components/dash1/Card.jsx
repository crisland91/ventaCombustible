export default function Card({ children, className = '' }) {
    return (
        <div className={`bg-white dark:bg-gray-800 rounded-xl shadow-lg p-4 ${className}`}>
            {children}
        </div>
    );
}

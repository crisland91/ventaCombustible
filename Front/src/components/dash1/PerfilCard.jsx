export default function PerfilCard({ ejecutivos = [], selectedVendedorId }) {

    // console.log(ejecutivos)
    // console.log(selectedVendedorId)

    const seller = ejecutivos.find((s) => s.id == selectedVendedorId);    
    const imageSrc = seller ? `/sellers/${seller.nameFile}` : '/sellers/Francisco.jpg';
    const name = seller ? seller.name : 'Selecciona un vendedor';

    return (
        
        <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden boxShadow">
            <div className="h-64 w-full bg-gray-300">
                <img
                    src={imageSrc}
                    alt={name}
                    className="w-full h-full object-cover"
                />
            </div>
            <div className="h-16 mt-2 flex items-center justify-center text-lg font-semibold dark:text-white">
                {name}
            </div>
        </div>
    );
}

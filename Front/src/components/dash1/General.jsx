import React, { useEffect, useState, useRef } from 'react';
import { Download } from 'lucide-react'; // o cualquier icono que uses
import html2pdf from 'html2pdf.js';

export default function General() {

    const DescargarContenedor = ({ id, titulo }) => {
        const handleDownload = () => {
            const element = document.getElementById(id);
            const opt = {
                margin: 0.5,
                filename: `${titulo}.pdf`,
                image: { type: 'jpeg', quality: 0.98 },
                html2canvas: { scale: 2 },
                jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
            };

            html2pdf().set(opt).from(element).save();
        };

        return (
            <button onClick={handleDownload} className="absolute top-2 right-2 p-1 rounded hover:bg-gray-200">
                <Download size={18} />
            </button>
        );
    };


    return (
        <div className="w-11/12 mx-auto sm:h-full md:h-[400px] flex flex-col items-center bg-transparent mt-2">
            <div className="flex md:flex-row sm:flex-col w-full gap-1 justify-center">

                {/* Contenedor 1 */}
                <div id="contenedor1" className="relative bg-red-500 sm:w-full md:w-1/3 sm:py-20 md:py-0 flex flex-col justify-center items-center border border-gray-300 shadow-lg rounded-lg">
                    <DescargarContenedor id="contenedor1" titulo="Contenedor_1" />
                    <h3 className="poppins-regular font-medium text-center"> Contenedor 1</h3>
                </div>

                {/* Contenedor 2 */}
                <div id="contenedor2" className="relative bg-white sm:w-full md:w-1/3 sm:mt-2 md:mt-0 flex flex-col justify-center items-center border border-gray-300 shadow-lg rounded-lg">
                    <DescargarContenedor id="contenedor2" titulo="Contenedor_2" />
                    <h3 className="poppins-regular font-medium text-center">Contenedor 2</h3>
                </div>

                {/* Contenedor 3 */}
                <div id="contenedor3" className="relative bg-white sm:w-full md:w-1/3 sm:mt-2 md:mt-0 flex flex-col justify-center items-center border border-gray-300 shadow-lg rounded-lg sm:p-10 md:p-0">
                    <DescargarContenedor id="contenedor3" titulo="Contenedor_3" />
                    <h3 className="poppins-regular font-medium text-center">Contenedor 3</h3>
                </div>

            </div>
        </div>
    );
}


import api from "./api";

export const getVentasEjecutivoPeriodo = async (idEjecutivo, periodo) => {

    // console.log(`/ventas/ejecutivo/${idEjecutivo}/periodo/${periodo}`)
    try {
        const response = await api.get(
            `/ventas/ejecutivo/${idEjecutivo}/periodo/${periodo}`
        );

        return response.data;

    } catch (error) {
        console.error("Error al obtener ventas:", error);
        throw error;
    }
};

export const getVentasResumenPeriodo = async (periodo) => {

    try {
        const response = await api.get(
            `/ventas/resumen/periodo/${periodo}`
        );

        return response.data;

    } catch (error) {
        console.error("Error al obtener resumen de ventas:", error);
        throw error;
    }
};
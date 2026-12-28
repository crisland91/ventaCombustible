import api from "./api";

export const getPPTO = async (idEjecutivo, periodo) => {

    // console.log(`/ppto/${idEjecutivo}/periodo/${periodo}`)
    

    try {
        const response = await api.get(
            `/ppto/${idEjecutivo}/periodo/${periodo}`
            // "/ppto/2/periodo/20266"
        );
        return response.data;

    } catch (error) {
        console.error("Error al obtener ppto:", error);
        throw error;
    }
};

export const getPPTO_Periodo = async (periodo) => {

    try {
        const response = await api.get(
            `/ppto/periodo/${periodo}`
        );
        return response.data;

    } catch (error) {
        console.error("Error al obtener ppto:", error);
        throw error;
    }
};

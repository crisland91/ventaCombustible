import api from "./api";

export const getEjecutivos = async () => {
    try {
        const response = await api.get("/ejecutivos");
        // console.log(response.data)
        return response.data;
    } catch (error) {
        console.error("Error al obtener ejecutivos:", error);
        throw error;
    }
};
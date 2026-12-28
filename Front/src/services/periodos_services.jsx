import api from "./api";

export const getPeriodos = async () => {
    try {
        const response = await api.get("/periodos");
        // console.log(response.data)
        return response.data;
    } catch (error) {
        console.error("Error al obtener periodos:", error);
        throw error;
    }
};
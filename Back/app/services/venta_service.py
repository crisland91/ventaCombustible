# from app.repositories.venta_repository import VentaRepository

# class VentaService:

#     @staticmethod
#     def obtener_por_ejecutivo(id_ejecutivo: int):

#         return VentaRepository.obtener_por_ejecutivo(id_ejecutivo)

from app.repositories.venta_repository import VentaRepository


class VentaService:

    @staticmethod
    def obtener_por_ejecutivo_periodo(id_ejecutivo: int,periodo: int):

        return VentaRepository.obtener_por_ejecutivo_periodo(
            id_ejecutivo,
            periodo
        )

    @staticmethod
    def obtener_por_periodo(periodo: int):

        return VentaRepository.obtener_por_periodo(periodo)

    @staticmethod
    def obtener_resumen_por_periodo(periodo: int):

        return VentaRepository.obtener_resumen_por_periodo(periodo)
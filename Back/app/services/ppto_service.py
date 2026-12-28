

from app.repositories.ppto_repository import Ppto_repository


class PptoService:

    @staticmethod
    def obtener_ppto(id_ejecutivo: int,periodo: int):

        return Ppto_repository.obtener_ppto(
            id_ejecutivo,
            periodo
        )

    def obtener_ppto_periodo(periodo: int):
        return Ppto_repository.obtener_ppto_periodo(periodo)
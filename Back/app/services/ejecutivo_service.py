from app.repositories.ejecutivo_repository import EjecutivoRepository


class EjecutivoService:

    @staticmethod
    def obtener_todos():
        return EjecutivoRepository.obtener_todos()
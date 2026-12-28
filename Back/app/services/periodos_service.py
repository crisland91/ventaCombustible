from app.repositories.periodos_reporsitory import PeriodosRepository


class PeriodosService:

    @staticmethod
    def obtener_todos():
        return PeriodosRepository.obtener_todos()
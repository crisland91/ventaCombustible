from app.config import dynamodb
from app.models.periodos import Periodos

table = dynamodb.Table("periodos_venta_m3")


class PeriodosRepository:

    @staticmethod
    def obtener_todos():

        response = table.scan()

        periodos = []

        for item in response["Items"]:

            periodos.append(
                Periodos(
                    id=int(item["id"]),
                    anio=int(item["anio"]),
                    mesNum=int(item["mesNum"]),
                    periodo=int(item["Periodo"])
                )
            )

        return sorted(periodos, key=lambda x: x.id)
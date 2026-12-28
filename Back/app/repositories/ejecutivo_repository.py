from app.config import dynamodb
from app.models.ejecutivo import Ejecutivo

table = dynamodb.Table("ejecutivos_venta_m3")


class EjecutivoRepository:

    @staticmethod
    def obtener_todos():

        response = table.scan()

        ejecutivos = []

        for item in response["Items"]:

            ejecutivos.append(
                Ejecutivo(
                    id=int(item["id"]),
                    name=item["name"],
                    nameFile=item["NameFile"]
                )
            )

        return sorted(ejecutivos, key=lambda x: x.id)
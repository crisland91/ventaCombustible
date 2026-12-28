from app.config import dynamodb
from app.models.ppto import Ppto
from boto3.dynamodb.conditions import Key

table = dynamodb.Table("PPTO")


class Ppto_repository:

    @staticmethod
    def obtener_ppto(id_ejecutivo: int,periodo: int):

        # print(id_ejecutivo)
        # print(periodo) 

        response = table.query(
            IndexName="PPTOPeriodoIndex",
            KeyConditionExpression=(
                Key("Id_ejecutivo").eq(id_ejecutivo)
                &
                Key("Periodo").eq(periodo)
            )
        )

        print(response)

        ppto_array = []

        for item in response["Items"]:

            print(item)

            ppto_array.append(
                Ppto(
                    Id=item["Id"],
                    DiasPeriodo=item["DiasPeriodo"],
                    Ejecutivo=item["Ejecutivo"],
                    Id_ejecutivo=item["Id_ejecutivo"],
                    Periodo=item["Periodo"],
                    PPTO=item["PPTO"],
                    PPTO_Diario=item["PPTO_Diario"],
                    Venta=item["Venta"],
                )
            )

        # return sorted(ppto_array, key=lambda x: x.id)
        return ppto_array


    @staticmethod
    def obtener_ppto_periodo(periodo):
        response = table.query(
            IndexName="PPTO_Periodo",
            KeyConditionExpression=(
                Key("Periodo").eq(periodo)
            )
        )
        ppto_array = []

        for item in response["Items"]:
            ppto_array.append(
                Ppto(
                    Id=item["Id"],
                    DiasPeriodo=item["DiasPeriodo"],
                    Ejecutivo=item["Ejecutivo"],
                    Id_ejecutivo=item["Id_ejecutivo"],
                    Periodo=item["Periodo"],
                    PPTO=item["PPTO"],
                    PPTO_Diario=item["PPTO_Diario"],
                    Venta=item["Venta"],
                )
            )
        return ppto_array
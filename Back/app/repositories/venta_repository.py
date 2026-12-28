from decimal import Decimal

from boto3.dynamodb.conditions import Key
from app.config import table
from app.models.venta import Venta


class VentaRepository:

    @staticmethod
    def _periodo_anterior(periodo: int) -> int:
        anio = periodo // 100
        mes = periodo % 100
        
        if mes == 1:
            return (anio - 1) * 100 + 12
        return periodo - 1

    @staticmethod
    def _query_por_ejecutivo_periodo(id_ejecutivo: int, periodo: int):

        response = table.query(
            IndexName="VentasPeriodoIndex",
            KeyConditionExpression=(
                Key("Id_ejecutivo").eq(id_ejecutivo)
                &
                Key("Periodo").eq(periodo)
            )
        )

        

        ventas = []

        for item in response["Items"]:

            ventas.append(
                Venta(
                    id=item["id"],
                    anio=item["Año"],
                    cantidad=item["Cantidad"],
                    cliente=item["Cliente"],
                    ejecutivo=item["Ejecutivo"],
                    fecha_emision=item["FechaEmision"],
                    id_cliente=item["Id_cliente"],
                    id_ejecutivo=item["Id_ejecutivo"],
                    mes=item["Mes"],
                    nombre_comercial=item["NombreComercial"],
                    producto=item["Producto"],
                    total=float(item["Total"]),
                    periodo=item["Periodo"]
                )
            )

        return ventas

    @staticmethod
    def obtener_por_ejecutivo_periodo(id_ejecutivo: int, periodo: int):

        print(id_ejecutivo)
        print(periodo)

        ventas = VentaRepository._query_por_ejecutivo_periodo(
            id_ejecutivo,
            periodo
        )

        periodo_anterior = VentaRepository._periodo_anterior(periodo)

        ventas += VentaRepository._query_por_ejecutivo_periodo(
            id_ejecutivo,
            periodo_anterior
        )

        return ventas

    @staticmethod
    def obtener_por_periodo(periodo: int):

        response = table.query(
            IndexName="VentasPorPeriodo_Index",
            KeyConditionExpression=Key("Periodo").eq(periodo)
        )
        ventas = []
        for item in response["Items"]:
            ventas.append(
                Venta(
                    id=item["id"],
                    anio=item["Año"],
                    cantidad=float(item["Cantidad"]),
                    cliente=item["Cliente"],
                    ejecutivo=item["Ejecutivo"],
                    fecha_emision=item["FechaEmision"],
                    id_cliente=item["Id_cliente"],
                    id_ejecutivo=int(item["Id_ejecutivo"]),
                    mes=item["Mes"],
                    nombre_comercial=item["NombreComercial"],
                    producto=item["Producto"],
                    total=float(item["Total"]),
                    periodo=int(item["Periodo"])
                )
            )
        return ventas

    @staticmethod
    def obtener_resumen_por_periodo(periodo: int):

        # Obtener periodo anterior
        periodo_anterior = VentaRepository._periodo_anterior(periodo)

        # Consultar ambos periodos
        ventas_actuales = VentaRepository._consultar_resumen(periodo)

        ventas_anteriores = VentaRepository._consultar_resumen(periodo_anterior)

        return {
            "periodo_actual": periodo,
            "periodo_anterior": periodo_anterior,
            "ventas_actuales": ventas_actuales,
            "ventas_anteriores": ventas_anteriores
        }



    @staticmethod
    def _consultar_resumen(periodo: int):

        response = table.query(
            IndexName="VentasPorPeriodo_Index",
            KeyConditionExpression=Key("Periodo").eq(periodo)
        )

        ventas_agrupadas = {}

        # Procesar todas las páginas de DynamoDB
        while True:

            for item in response["Items"]:

                fecha = item["FechaEmision"]
                id_ejecutivo = int(item["Id_ejecutivo"])
                ejecutivo = item["Ejecutivo"]
                producto = item["Producto"]
                cantidad = Decimal(str(item["Cantidad"]))

                clave = (
                    fecha,
                    id_ejecutivo,
                    ejecutivo,
                    producto
                )

                if clave not in ventas_agrupadas:
                    ventas_agrupadas[clave] = Decimal("0")

                ventas_agrupadas[clave] += cantidad

            if "LastEvaluatedKey" not in response:
                break

            response = table.query(
                IndexName="VentasPorPeriodo_Index",
                KeyConditionExpression=Key("Periodo").eq(periodo),
                ExclusiveStartKey=response["LastEvaluatedKey"]
            )

        resultado = []

        for clave, cantidad in ventas_agrupadas.items():

            fecha, id_ejecutivo, ejecutivo, producto = clave

            resultado.append({
                "fecha_emision": fecha,
                "id_ejecutivo": id_ejecutivo,
                "ejecutivo": ejecutivo,
                "producto": producto,
                "cantidad": float(cantidad)
            })

        return sorted(
            resultado,
            key=lambda x: (
                x["fecha_emision"],
                x["id_ejecutivo"],
                x["producto"]
            )
        )








        # response = table.query(
        #     IndexName="VentasPorPeriodo_Index",
        #     KeyConditionExpression=Key("Periodo").eq(periodo)
        # )
        # ventas_agrupadas = {}
        # # Procesar todas las páginas de DynamoDB
        # while True:
        #     for item in response["Items"]:
        #         fecha = item["FechaEmision"]
        #         id_ejecutivo = int(item["Id_ejecutivo"])
        #         ejecutivo = item["Ejecutivo"]
        #         producto = item["Producto"]
        #         cantidad = Decimal(str(item["Cantidad"]))

        #         # Clave de agrupación
        #         clave = (
        #             fecha,
        #             id_ejecutivo,
        #             ejecutivo,
        #             producto
        #         )
        #         if clave not in ventas_agrupadas:
        #             ventas_agrupadas[clave] = Decimal("0")
        #         ventas_agrupadas[clave] += cantidad

        #     # Revisar si existen más registros
        #     if "LastEvaluatedKey" not in response:
        #         break

        #     response = table.query(
        #         IndexName="PeriodoIndex",
        #         KeyConditionExpression=Key("Periodo").eq(periodo),
        #         ExclusiveStartKey=response["LastEvaluatedKey"]
        #     )
        # # Construir resultado
        # resultado = []
        # for clave, cantidad in ventas_agrupadas.items():
        #     fecha, id_ejecutivo, ejecutivo, producto = clave
        #     resultado.append({
        #         "fecha_emision": fecha,
        #         "id_ejecutivo": id_ejecutivo,
        #         "ejecutivo": ejecutivo,
        #         "producto": producto,
        #         "cantidad": float(cantidad)
        #     })
        # return sorted(
        #     resultado,
        #     key=lambda x: (
        #         x["fecha_emision"],
        #         x["id_ejecutivo"],
        #         x["producto"]
        #     )
        # )
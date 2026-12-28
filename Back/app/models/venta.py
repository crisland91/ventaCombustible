from pydantic import BaseModel

class Venta(BaseModel):
    id: str
    anio: int
    cantidad: float          # o int si realmente son unidades enteras
    cliente: str
    ejecutivo: str
    fecha_emision: str
    id_cliente: int
    id_ejecutivo: int
    mes: int
    nombre_comercial: str
    producto: str
    total: float
    periodo: int
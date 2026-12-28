from pydantic import BaseModel

class Ppto(BaseModel):
    Id: str
    DiasPeriodo: int
    Ejecutivo: str          # o int si realmente son unidades enteras
    Id_ejecutivo: int
    Periodo: int
    PPTO: float
    PPTO_Diario: float
    Venta: float
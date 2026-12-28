from pydantic import BaseModel

class Periodos(BaseModel):
    id: int
    anio: int
    mesNum: int
    periodo: int

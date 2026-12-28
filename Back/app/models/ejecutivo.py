from pydantic import BaseModel

class Ejecutivo(BaseModel):
    id: int
    name: str
    nameFile: str
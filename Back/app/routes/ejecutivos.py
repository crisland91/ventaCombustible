from fastapi import APIRouter
from app.services.ejecutivo_service import EjecutivoService

router = APIRouter(
    prefix="/ejecutivos",
    tags=["Ejecutivos"]
)


@router.get("")
def obtener_ejecutivos():

    return EjecutivoService.obtener_todos()
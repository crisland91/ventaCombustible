from fastapi import APIRouter
from app.services.periodos_service import PeriodosService

router = APIRouter(
    prefix="/periodos",
    tags=["Periodos"]
)


@router.get("")
def obtener_periodos():

    return PeriodosService.obtener_todos()
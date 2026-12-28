from fastapi import APIRouter
from app.services.ppto_service import PptoService


router = APIRouter(
    prefix="/ppto",
    tags=["PPTO"]
)


@router.get("/{id_ejecutivo}/periodo/{periodo}")
def obtener_ppto(id_ejecutivo: int, periodo: int):    

    return PptoService.obtener_ppto(
        id_ejecutivo,
        periodo
    )

@router.get("/periodo/{periodo}")
def obtener_ppto( periodo: int):    

    return PptoService.obtener_ppto_periodo(
        periodo
    )
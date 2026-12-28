from fastapi import APIRouter
from app.services.venta_service import VentaService


router = APIRouter(
    prefix="/ventas",
    tags=["Ventas"]
)


@router.get("/ejecutivo/{id_ejecutivo}/periodo/{periodo}")
def obtener_ventas(id_ejecutivo: int, periodo: int):

    

    return VentaService.obtener_por_ejecutivo_periodo(
        id_ejecutivo,
        periodo
    )

@router.get("/periodo/{periodo}")
def obtener_ventas_periodo(periodo: int):

    return VentaService.obtener_por_periodo(periodo)

@router.get("/resumen/periodo/{periodo}")
def obtener_resumen_ventas(periodo: int):

    return VentaService.obtener_resumen_por_periodo(periodo)
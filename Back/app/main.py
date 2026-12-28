from fastapi import FastAPI
from mangum import Mangum
from fastapi.middleware.cors import CORSMiddleware

from app.routes.ventas import router as ventas_router
from app.routes.ejecutivos import router as ejecutivos_router
from app.routes.periodo import router as periodos_router
from app.routes.ppto import router as ppto_router


app = FastAPI(
    title="Ventas API",
    version="1.0.0"
)

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(ventas_router)
app.include_router(ejecutivos_router)
app.include_router(periodos_router)
app.include_router(ppto_router)

handler = Mangum(app)
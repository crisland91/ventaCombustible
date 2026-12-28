from fastapi import APIRouter

router = APIRouter()


@router.get("/products")
def get_products():

    return [
        {
            "id": 1,
            "producto": "Laptop",
            "precio": 25000
        },
        {
            "id": 2,
            "producto": "Mouse",
            "precio": 500
        }
    ]
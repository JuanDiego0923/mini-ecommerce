from pydantic import BaseModel
from typing import List

class ProductResponse(BaseModel):
    id: int
    name: str
    price: float
    description: str

    class Config:
        orm_mode = True


class CartItemCreate(BaseModel):
    product_id: int
    quantity: int


class CartCreate(BaseModel):
    items: List[CartItemCreate]

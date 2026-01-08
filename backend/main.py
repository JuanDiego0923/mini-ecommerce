from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import SessionLocal, engine
import models, schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Mini Ecommerce API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@app.get("/products", response_model=list[schemas.ProductResponse])
def get_products(db: Session = Depends(get_db)):
    products = db.query(models.Product).all()

    if not products:
        sample_products = [
            models.Product(
                name="Laptop Lenovo ThinkPad",
                price=3500,
                description="Portátil empresarial de alto rendimiento con procesador Intel y SSD"
            ),
            models.Product(
                name="Mouse Logitech Inalámbrico",
                price=50,
                description="Mouse ergonómico inalámbrico con sensor de alta precisión"
            ),
            models.Product(
                name="Teclado Mecánico RGB",
                price=120,
                description="Teclado mecánico con retroiluminación RGB y switches azules"
            ),
            models.Product(
                name="Monitor Samsung 24''",
                price=850,
                description="Monitor Full HD de 24 pulgadas con panel IPS"
            ),
            models.Product(
                name="Audífonos Sony WH-1000XM5",
                price=980,
                description="Audífonos con cancelación de ruido y audio de alta fidelidad"
            ),
            models.Product(
                name="Disco SSD 1TB",
                price=420,
                description="Unidad de estado sólido de 1TB para alto rendimiento"
            ),
            models.Product(
                name="Memoria RAM 16GB DDR4",
                price=260,
                description="Memoria RAM DDR4 de 16GB para multitarea avanzada"
            ),
                models.Product(
                name="Webcam Full HD",
                price=180,
                description="Cámara web Full HD ideal para videollamadas y streaming"
            ),
        ]
        db.add_all(sample_products)
        db.commit()
        products = db.query(models.Product).all()

    return products


@app.post("/cart")
def save_cart(cart: schemas.CartCreate, db: Session = Depends(get_db)):
    new_cart = models.Cart()
    db.add(new_cart)
    db.commit()
    db.refresh(new_cart)

    for item in cart.items:
        cart_item = models.CartItem(
            cart_id=new_cart.id,
            product_id=item.product_id,
            quantity=item.quantity
        )
        db.add(cart_item)

    db.commit()

    return {"message": "Carrito guardado correctamente"}

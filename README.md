MINI ECOMMERCE – PRUEBA TÉCNICA
-------------------------------

DESCRIPCIÓN GENERAL
Este proyecto corresponde a una prueba técnica de Mini Ecommerce desarrollada con React para el frontend y FastAPI con SQLAlchemy para el backend.
El objetivo es demostrar la integración entre frontend y backend, el manejo de estado, el consumo de APIs y la persistencia de datos, aplicando buenas prácticas de desarrollo.
-------------------------------

FUNCIONALIDADES
Frontend (React):
- Listado de productos obtenido desde el backend
- Visualización de productos en tarjetas
- Agregar productos al carrito
- Modificar cantidades de productos
- Eliminar productos del carrito
- Visualizar el total del carrito
- Guardar el carrito en el backend
- Persistencia temporal del carrito usando localStorage
- Interfaz intuitiva con carrito tipo Drawer
Backend (FastAPI):
- Endpoint para listar productos
- Creación automática de productos de ejemplo si la base de datos está vacía
- Endpoint para guardar carritos y sus ítems
- Persistencia de datos usando SQLite
-------------------------------

ARQUITECTURA DEL PROYECTO
Backend:
- database.py: configuración de la base de datos
- models.py: modelos SQLAlchemy (Product, Cart, CartItem)
- schemas.py: esquemas Pydantic
- main.py: endpoints y configuración de FastAPI
- ecommerce.db: base de datos SQLite
Frontend:
- api/: funciones para consumir el backend
- components/: componentes de la interfaz
- context/: contexto global del carrito
- App.tsx: componente principal
- main.tsx: punto de entrada
- style.css: estilos globales
-------------------------------

CÓMO EJECUTAR EL PROYECTO
Backend:

Requisitos:
Python 3.10 o superior

Instalar dependencias:
pip install fastapi uvicorn sqlalchemy pydantic

Ejecutar el servidor:
uvicorn main:app --reload --port 8080

El backend estará disponible en:
http://127.0.0.1:8080

Frontend:

Requisitos:
Node.js 18 o superior

Instalar dependencias:
npm install

Ejecutar la aplicación:
npm run dev

El frontend estará disponible en:
http://localhost:5173

ENDPOINTS PRINCIPALES

GET /products
Obtiene el listado de productos disponibles.

POST /cart
Guarda un carrito con sus productos y cantidades.

Ejemplo de payload:
{
    "items": [
        { "product_id": 1, "quantity": 2 },
        { "product_id": 3, "quantity": 1 }
    ]
}
-------------------------------

DECISIONES TÉCNICAS
- FastAPI fue elegido por su rapidez de desarrollo.
- SQLite se utilizó como base de datos por su simplicidad y adecuación al alcance de la prueba.
- React con Context API se usó para manejar el estado global del carrito de forma clara y sin sobreingeniería.
- El carrito se implementó como un Drawer para mejorar la experiencia de usuario.
- Se mantuvo una separación clara entre lógica de negocio, consumo de API y presentación.
-------------------------------

Juan Diego Mosquera Ambuila
Desarrollador Backend / Fullstack Junior
Proyecto desarrollado como parte de una prueba técnica con fines demostrativos.
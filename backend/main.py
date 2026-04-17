from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# data sementara (dummy)
products = [
    {"id": 1, "name": "Pompa Air", "price": 500000},
    {"id": 2, "name": "Selang Air", "price": 50000},
]

@app.get("/")
def root():
    return {"message": "Backend jalan!"}

@app.get("/products")
def get_products():
    return products
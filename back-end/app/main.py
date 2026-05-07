from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.db import engine, Base

from app.routes.upload import router as upload_router
from app.routes.documents import router as documents_router
from app.routes.notifications import router as notifications_router
from app.routes.sse import router as sse_router

app = FastAPI()

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload_router)
app.include_router(documents_router)
app.include_router(notifications_router)
app.include_router(sse_router)


@app.get("/")
def home():
    return {
        "message": "Backend running"
    }
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sse_starlette.sse import EventSourceResponse
import asyncio
import json

from app.db import engine, Base
from app.sse import subscribers

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create tables
Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {"message": "Backend running"}


@app.get("/notifications/stream")
async def notification_stream():

    async def event_generator():
        queue = asyncio.Queue()
        subscribers.append(queue)

        try:
            while True:
                data = await queue.get()

                yield {
                    "event": "message",
                    "data": json.dumps(data)
                }

        except asyncio.CancelledError:
            pass

        finally:
            subscribers.remove(queue)

    return EventSourceResponse(event_generator())
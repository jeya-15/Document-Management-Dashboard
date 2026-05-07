from fastapi import APIRouter

from sse_starlette.sse import EventSourceResponse

import asyncio
import json

from app.sse import subscribers

router = APIRouter()


@router.get("/notifications/stream")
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

        finally:
            subscribers.remove(queue)

    return EventSourceResponse(event_generator())
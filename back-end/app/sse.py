import asyncio

subscribers = []


async def broadcast_notification(data):
    for queue in subscribers:
        await queue.put(data)
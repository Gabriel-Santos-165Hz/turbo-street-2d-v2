import asyncio

async def run_tick(callback, interval: float = 0.033):
    while True:
        await callback()
        await asyncio.sleep(interval)

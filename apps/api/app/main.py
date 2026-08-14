from fastapi import FastAPI

app = FastAPI(
    title="Legal AI Platform API",
    version="0.1.0",
    description="API foundation for a secure Kenyan legal AI platform.",
)


@app.get("/health", tags=["system"])
async def health() -> dict[str, str]:
    return {"status": "ok"}

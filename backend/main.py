from fastapi import FastAPI

app = FastAPI(
    title="Cravely API",
    description="Food Delivery Platform API",
    version="1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to Cravely API",
        "status": "success"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }


if __name__ == "__main__":
    import uvicorn

    uvicorn.run(
        "main:app",
        host="127.0.0.1",
        port=8000,
        reload=True
    )
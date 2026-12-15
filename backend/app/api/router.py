from fastapi import APIRouter

from app.api.routes.monitor_rt import router as monitoring_router
from app.api.routes.user_rt import router as user_router

router = APIRouter()

router.include_router(monitoring_router, prefix="/monitor", tags=["Monitor"])
router.include_router(user_router, prefix="/users", tags=["Users"])
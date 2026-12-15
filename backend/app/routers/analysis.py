from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.assessment import Assessment
from app.services.analytics_service import analytics_service
from app.utils.security import get_current_user

router = APIRouter(prefix="/analysis", tags=["Analysis"])

@router.get("")
def get_analysis(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    assessments = (
        db.query(Assessment)
        .filter(Assessment.user_id == current_user.id)
        .all()
    )
    analysis = analytics_service.get_analysis_data(assessments)
    return analysis

import os
from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.assessment import Assessment
from app.services.pdf_service import pdf_service
from app.utils.security import get_current_user

router = APIRouter(prefix="/reports", tags=["Reports"])

@router.get("/{id}/download")
def download_report_pdf(
    id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    assessment = (
        db.query(Assessment)
        .filter(Assessment.id == id, Assessment.user_id == current_user.id)
        .first()
    )
    if not assessment:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Assessment record not found or access denied."
        )

    try:
        pdf_path = pdf_service.generate_assessment_pdf(assessment, current_user)
        filename = f"diabetes_health_report_{id}.pdf"
        return FileResponse(
            path=pdf_path,
            filename=filename,
            media_type="application/pdf"
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to generate PDF report: {str(e)}"
        )

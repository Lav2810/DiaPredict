from typing import List
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.user import User
from app.models.assessment import Assessment
from app.schemas.assessment import AssessmentCreate, AssessmentResponse
from app.services.ml_service import ml_service
from app.utils.security import get_current_user

router = APIRouter(prefix="/assessment", tags=["Assessment"])

@router.post("/predict", response_model=AssessmentResponse, status_code=status.HTTP_201_CREATED)
def predict_and_save_assessment(
    data: AssessmentCreate,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    try:
        input_dict = data.model_dump()
        prediction, confidence, risk_level = ml_service.predict(input_dict)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Machine learning prediction failed: {str(e)}"
        )

    # Save to SQLite database
    assessment = Assessment(
        user_id=current_user.id,
        gender=data.gender,
        age=data.age,
        hypertension=data.hypertension,
        heart_disease=data.heart_disease,
        smoking_history=data.smoking_history,
        bmi=data.bmi,
        HbA1c_level=data.HbA1c_level,
        blood_glucose_level=data.blood_glucose_level,
        prediction=prediction,
        probability_or_confidence=confidence,
        risk_level=risk_level
    )
    db.add(assessment)
    db.commit()
    db.refresh(assessment)

    return assessment

@router.get("/history", response_model=List[AssessmentResponse])
def get_assessment_history(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    assessments = (
        db.query(Assessment)
        .filter(Assessment.user_id == current_user.id)
        .order_by(Assessment.created_at.desc())
        .all()
    )
    return assessments

@router.get("/{id}", response_model=AssessmentResponse)
def get_assessment_by_id(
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
    return assessment

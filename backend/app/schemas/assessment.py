from datetime import datetime
from pydantic import BaseModel, Field

class AssessmentCreate(BaseModel):
    gender: str = Field(..., description="Categorical: Female, Male, Other")
    age: float = Field(..., ge=1, le=120)
    hypertension: int = Field(..., ge=0, le=1)
    heart_disease: int = Field(..., ge=0, le=1)
    smoking_history: str = Field(..., description="Categorical: never, No Info, current, former, ever, not current")
    bmi: float = Field(..., ge=10.0, le=80.0)
    HbA1c_level: float = Field(..., ge=3.0, le=15.0)
    blood_glucose_level: float = Field(..., ge=50.0, le=500.0)

class AssessmentResponse(BaseModel):
    id: int
    user_id: int
    gender: str
    age: float
    hypertension: int
    heart_disease: int
    smoking_history: str
    bmi: float
    HbA1c_level: float
    blood_glucose_level: float
    prediction: int
    probability_or_confidence: float
    estimated_diabetes_probability: float = Field(default=0.0)
    risk_level: str
    created_at: datetime

    def __init__(self, **data):
        if 'probability_or_confidence' in data and ('estimated_diabetes_probability' not in data or data['estimated_diabetes_probability'] == 0.0):
            data['estimated_diabetes_probability'] = data['probability_or_confidence']
        super().__init__(**data)

    class Config:
        from_attributes = True

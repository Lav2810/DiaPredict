from datetime import datetime
from sqlalchemy import Column, Integer, String, Float, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from app.database import Base

class Assessment(Base):
    __tablename__ = "assessments"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False, index=True)
    
    gender = Column(String(20), nullable=False)
    age = Column(Float, nullable=False)
    hypertension = Column(Integer, nullable=False)
    heart_disease = Column(Integer, nullable=False)
    smoking_history = Column(String(50), nullable=False)
    bmi = Column(Float, nullable=False)
    HbA1c_level = Column(Float, nullable=False)
    blood_glucose_level = Column(Float, nullable=False)
    
    prediction = Column(Integer, nullable=False) # 0 or 1
    probability_or_confidence = Column(Float, nullable=False) # e.g. 0.854
    risk_level = Column(String(50), nullable=False) # Lower Estimated Risk, Moderate Estimated Risk, Higher Estimated Risk
    
    created_at = Column(DateTime, default=datetime.utcnow, index=True)

    user = relationship("User", back_populates="assessments")

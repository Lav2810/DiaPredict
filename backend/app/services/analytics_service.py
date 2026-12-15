from typing import List, Dict, Any
from app.models.assessment import Assessment

class AnalyticsService:
    @staticmethod
    def get_dashboard_summary(assessments: List[Assessment]) -> Dict[str, Any]:
        if not assessments:
            return {
                "has_assessment": False,
                "total_assessments": 0,
                "latest_assessment": None,
                "history": []
            }

        # Sort by creation date ascending
        sorted_assessments = sorted(assessments, key=lambda a: a.created_at)
        
        # Build serializable list of assessment history (sorted newest first)
        history_list = [
            {
                "id": a.id,
                "user_id": a.user_id,
                "gender": a.gender,
                "age": a.age,
                "hypertension": a.hypertension,
                "heart_disease": a.heart_disease,
                "smoking_history": a.smoking_history,
                "bmi": a.bmi,
                "HbA1c_level": a.HbA1c_level,
                "blood_glucose_level": a.blood_glucose_level,
                "prediction": a.prediction,
                "probability_or_confidence": a.probability_or_confidence,
                "estimated_diabetes_probability": a.probability_or_confidence,
                "risk_level": a.risk_level,
                "created_at": a.created_at.isoformat() if hasattr(a.created_at, 'isoformat') else str(a.created_at)
            }
            for a in reversed(sorted_assessments)
        ]

        latest_dict = history_list[0]

        return {
            "has_assessment": True,
            "total_assessments": len(assessments),
            "latest_assessment": latest_dict,
            "history": history_list
        }

    @staticmethod
    def get_analysis_data(assessments: List[Assessment]) -> Dict[str, Any]:
        if not assessments:
            return {
                "has_data": False,
                "total_assessments": 0,
                "trends": [],
                "latest": None,
                "previous": None
            }

        sorted_assessments = sorted(assessments, key=lambda a: a.created_at)

        trends = []
        for a in sorted_assessments:
            date_str = a.created_at.strftime("%b %d") if hasattr(a.created_at, 'strftime') else str(a.created_at)
            full_date_str = a.created_at.strftime("%Y-%m-%d") if hasattr(a.created_at, 'strftime') else str(a.created_at)
            trends.append({
                "id": a.id,
                "date": date_str,
                "full_date": full_date_str,
                "bmi": a.bmi,
                "blood_glucose": a.blood_glucose_level,
                "hba1c": a.HbA1c_level,
                "risk_level": a.risk_level,
                "probability": a.probability_or_confidence
            })

        latest = sorted_assessments[-1]
        previous = sorted_assessments[-2] if len(sorted_assessments) > 1 else None

        latest_dict = {
            "bmi": latest.bmi,
            "blood_glucose": latest.blood_glucose_level,
            "hba1c": latest.HbA1c_level,
            "hypertension": latest.hypertension,
            "heart_disease": latest.heart_disease,
            "smoking_history": latest.smoking_history,
            "risk_level": latest.risk_level,
            "probability": latest.probability_or_confidence,
            "created_at": latest.created_at.isoformat() if hasattr(latest.created_at, 'isoformat') else str(latest.created_at)
        }

        previous_dict = {
            "bmi": previous.bmi,
            "blood_glucose": previous.blood_glucose_level,
            "hba1c": previous.HbA1c_level,
            "risk_level": previous.risk_level,
            "probability": previous.probability_or_confidence,
            "created_at": previous.created_at.isoformat() if hasattr(previous.created_at, 'isoformat') else str(previous.created_at)
        } if previous else None

        return {
            "has_data": True,
            "total_assessments": len(assessments),
            "trends": trends,
            "latest": latest_dict,
            "previous": previous_dict
        }

analytics_service = AnalyticsService()

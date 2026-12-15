import os
import joblib
import pandas as pd
from typing import Dict, Tuple, Any
from app.config import settings

class MLService:
    def __init__(self):
        self.model_path = settings.MODEL_PATH
        self.pipeline = None
        self._load_model()

    def _load_model(self):
        if os.path.exists(self.model_path):
            try:
                self.pipeline = joblib.load(self.model_path)
                print(f"[INFO] ML Model loaded successfully from {self.model_path}")
            except Exception as e:
                print(f"[ERROR] Failed to load ML Model from {self.model_path}: {e}")
                self.pipeline = None
        else:
            print(f"[WARNING] Model file not found at {self.model_path}")

    def predict(self, input_data: Dict[str, Any]) -> Tuple[int, float, str]:
        if self.pipeline is None:
            self._load_model()
            if self.pipeline is None:
                raise RuntimeError("ML model is not loaded. Please train the model first.")

        # Construct dataframe with exact expected columns
        feature_dict = {
            "gender": [str(input_data["gender"])],
            "age": [float(input_data["age"])],
            "hypertension": [int(input_data["hypertension"])],
            "heart_disease": [int(input_data["heart_disease"])],
            "smoking_history": [str(input_data["smoking_history"])],
            "bmi": [float(input_data["bmi"])],
            "HbA1c_level": [float(input_data["HbA1c_level"])],
            "blood_glucose_level": [float(input_data["blood_glucose_level"])]
        }

        df_input = pd.DataFrame(feature_dict)

        # Predict
        prediction_class = int(self.pipeline.predict(df_input)[0])
        
        # Predict probability
        if hasattr(self.pipeline, "predict_proba"):
            proba_arr = self.pipeline.predict_proba(df_input)[0]
            probability = float(proba_arr[1])
        else:
            probability = 1.0 if prediction_class == 1 else 0.0

        # Responsible risk level mapping
        if prediction_class == 1:
            if probability >= 0.70:
                risk_level = "Higher Estimated Risk"
            else:
                risk_level = "Moderate Estimated Risk"
        else:
            if probability >= 0.35:
                risk_level = "Moderate Estimated Risk"
            else:
                risk_level = "Lower Estimated Risk"

        return prediction_class, probability, risk_level

ml_service = MLService()

import os

class Settings:
    PROJECT_NAME: str = "DiaPredict - Diabetes Health & Risk Assessment"
    API_V1_STR: str = "/api"
    SECRET_KEY: str = os.getenv("JWT_SECRET_KEY", "diapredict_super_secret_jwt_key_change_in_production_2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 # 24 hours
    
    BASE_DIR: str = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    MODEL_PATH: str = os.path.join(BASE_DIR, "models", "best_diabetes_model.pkl")
    METRICS_PATH: str = os.path.join(BASE_DIR, "models", "model_metrics.json")
    REPORTS_DIR: str = os.path.join(BASE_DIR, "reports")
    
    @property
    def DATABASE_URL(self) -> str:
        db_path = os.getenv("DATABASE_PATH", os.path.join(self.BASE_DIR, "diabetes.db"))
        return f"sqlite:///{db_path}"

settings = Settings()

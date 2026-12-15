import os
import json
import joblib
import pandas as pd
import numpy as np
from datetime import datetime
from sklearn.model_selection import train_test_split
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    roc_auc_score,
    confusion_matrix
)
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier, ExtraTreesClassifier
from xgboost import XGBClassifier

def train():
    # File paths
    base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    csv_path = os.path.join(base_dir, "data", "diabetes_prediction_dataset.csv")
    models_dir = os.path.join(base_dir, "models")
    os.makedirs(models_dir, exist_ok=True)

    print(f"[INFO] Loading dataset from: {csv_path}")
    if not os.path.exists(csv_path):
        raise FileNotFoundError(f"Dataset not found at {csv_path}")

    # Load dataset
    df_raw = pd.read_csv(csv_path)
    total_rows = len(df_raw)
    print(f"[INFO] Raw dataset loaded: {total_rows} rows, {df_raw.shape[1]} columns")

    # Detect exact duplicates
    duplicate_rows = df_raw.duplicated().sum()
    print(f"[INFO] Detected {duplicate_rows} exact duplicate rows in memory.")

    # Deduplicate in memory
    df = df_raw.drop_duplicates().copy()
    cleaned_rows = len(df)
    print(f"[INFO] Dataset after dropping exact duplicates in memory: {cleaned_rows} rows.")

    # Validate target column
    if "diabetes" not in df.columns:
        raise ValueError("Target column 'diabetes' not found in dataset.")

    # Separate features and target
    X = df.drop("diabetes", axis=1)
    y = df["diabetes"]

    # Define categorical and numerical features
    categorical_features = ["gender", "smoking_history"]
    numerical_features = ["age", "hypertension", "heart_disease", "bmi", "HbA1c_level", "blood_glucose_level"]

    # Inspect categories
    gender_categories = list(df["gender"].unique())
    smoking_categories = list(df["smoking_history"].unique())
    print(f"[INFO] Discovered gender categories: {gender_categories}")
    print(f"[INFO] Discovered smoking_history categories: {smoking_categories}")

    # Preprocessor using ColumnTransformer
    preprocessor = ColumnTransformer(
        transformers=[
            ("cat", OneHotEncoder(handle_unknown="ignore", sparse_output=False), categorical_features),
            ("num", StandardScaler(), numerical_features)
        ],
        remainder="drop"
    )

    # Train / Test split (80/20, stratified, random_state=42)
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.20, random_state=42, stratify=y
    )
    print(f"[INFO] Train set size: {len(X_train)}, Test set size: {len(X_test)}")

    # Candidate models
    candidate_models = {
        "Logistic Regression": LogisticRegression(max_iter=1000, random_state=42),
        "Random Forest": RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1),
        "Extra Trees": ExtraTreesClassifier(n_estimators=100, random_state=42, n_jobs=-1),
        "XGBoost": XGBClassifier(use_label_encoder=False, eval_metric="logloss", random_state=42, n_jobs=-1)
    }

    model_results = {}
    best_model_name = None
    best_pipeline = None
    best_scores = (-1.0, -1.0, -1.0) # (roc_auc, f1, recall)

    print("\n" + "="*60)
    print("MODEL TRAINING & EVALUATION")
    print("="*60)

    for name, clf in candidate_models.items():
        print(f"\n[TRAINING] {name}...")
        pipeline = Pipeline(steps=[
            ("preprocessor", preprocessor),
            ("classifier", clf)
        ])
        
        pipeline.fit(X_train, y_train)
        
        y_pred = pipeline.predict(X_test)
        if hasattr(pipeline, "predict_proba"):
            y_proba = pipeline.predict_proba(X_test)[:, 1]
        else:
            y_proba = y_pred

        acc = float(accuracy_score(y_test, y_pred))
        prec = float(precision_score(y_test, y_pred, zero_division=0))
        rec = float(recall_score(y_test, y_pred, zero_division=0))
        f1 = float(f1_score(y_test, y_pred, zero_division=0))
        roc_auc = float(roc_auc_score(y_test, y_proba))
        cm = confusion_matrix(y_test, y_pred).tolist()

        metrics = {
            "accuracy": round(acc, 4),
            "precision": round(prec, 4),
            "recall": round(rec, 4),
            "f1_score": round(f1, 4),
            "roc_auc": round(roc_auc, 4),
            "confusion_matrix": cm
        }
        
        model_results[name] = metrics
        print(f"Results for {name}:")
        print(f"  Accuracy:  {metrics['accuracy']}")
        print(f"  Precision: {metrics['precision']}")
        print(f"  Recall:    {metrics['recall']}")
        print(f"  F1 Score:  {metrics['f1_score']}")
        print(f"  ROC-AUC:   {metrics['roc_auc']}")

        # Deterministic evaluation selection: ROC-AUC (primary), F1 (secondary), Recall (tertiary)
        current_scores = (roc_auc, f1, rec)
        if current_scores > best_scores:
            best_scores = current_scores
            best_model_name = name
            best_pipeline = pipeline

    print("\n" + "="*60)
    print(f"[WINNER] Best Model Selected: {best_model_name}")
    print(f"  ROC-AUC: {model_results[best_model_name]['roc_auc']}")
    print(f"  F1-Score: {model_results[best_model_name]['f1_score']}")
    print(f"  Recall: {model_results[best_model_name]['recall']}")
    print("="*60 + "\n")

    # Save complete pipeline
    model_pkl_path = os.path.join(models_dir, "best_diabetes_model.pkl")
    joblib.dump(best_pipeline, model_pkl_path)
    print(f"[SAVED] Complete pipeline saved to: {model_pkl_path}")

    # Save metrics json
    metrics_json_path = os.path.join(models_dir, "model_metrics.json")
    with open(metrics_json_path, "w") as f:
        json.dump({
            "selected_model": best_model_name,
            "models_evaluated": model_results
        }, f, indent=4)
    print(f"[SAVED] Metrics saved to: {metrics_json_path}")

    # Save metadata json
    metadata_json_path = os.path.join(models_dir, "model_metadata.json")
    with open(metadata_json_path, "w") as f:
        json.dump({
            "training_date": datetime.now().isoformat(),
            "raw_total_rows": total_rows,
            "duplicate_rows_dropped": int(duplicate_rows),
            "cleaned_rows": cleaned_rows,
            "selected_model": best_model_name,
            "features": {
                "categorical": categorical_features,
                "numerical": numerical_features
            },
            "categorical_values": {
                "gender": gender_categories,
                "smoking_history": smoking_categories
            },
            "selection_criteria": "Primary: ROC-AUC, Secondary: F1 Score, Tertiary: Recall"
        }, f, indent=4)
    print(f"[SAVED] Metadata saved to: {metadata_json_path}")

if __name__ == "__main__":
    train()

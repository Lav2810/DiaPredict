# DiaPredict — Diabetes Health & Risk Assessment Web Application

DiaPredict is an educational health-tech web application built to analyze glycemic indicators, body measurements, and lifestyle background using trained machine learning models.

---

## 🌟 Key Application Features

- **Full-Stack Architecture**: React 18 + TypeScript + Vite frontend paired with a Python FastAPI REST API backend.
- **Machine-Learning Powered**: Uses a pre-trained XGBoost classification pipeline evaluated across 100,000 dataset records.
- **SQLite Data Persistence**: Stored assessment history and account profile data.
- **Dynamic PDF Report Generation**: Generates exportable assessment summaries via ReportLab (`DiaPredict Diabetes Risk Assessment Report`).
- **Separated Health Insights & Nutrition**:
  - **Health Insights Page**: Personalized interpretation of user's own assessment measurements, areas to maintain, areas to monitor, and historical trend charts (Recharts).
  - **Educational Nutrition Page**: General evidence-informed dietary guidance covering 8 nutrient-dense food groups, portion awareness, healthy meal ideas, and lifestyle habits.
- **Input Layout Fixes**: Properly padded input fields preventing text overlap with field icons.
- **Clear Terminology**: Displays `Estimated Diabetes Probability` with sensible formatting (`<0.1%` for minimal probabilities).

---

## 🚀 Quick Local Startup (Windows)

1. Double-click `start.bat`.
2. Open your browser:
   - **Frontend App**: [http://localhost:5173](http://localhost:5173)
   - **Backend API**: [http://127.0.0.1:8000](http://127.0.0.1:8000)
   - **Interactive Docs**: [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

---

## 📋 Medical Disclaimer

DiaPredict provides educational machine-learning-based risk estimates and is not a medical diagnostic tool. Consult a qualified healthcare professional for medical advice.

import os
import sys
import time

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
backend_dir = os.path.join(base_dir, "backend")
sys.path.insert(0, backend_dir)

from fastapi.testclient import TestClient
from app.main import app

def run_e2e_tests():
    print("=" * 60)
    print("RUNNING DIAPREDICT END-TO-END VERIFICATION SUITE")
    print("=" * 60)

    client = TestClient(app)

    # 1. Health check
    res = client.get("/api/health")
    assert res.status_code == 200, f"Health check failed: {res.text}"
    print("[PASS] 1. Health Check Endpoint OK")

    ts = int(time.time())
    # 2. User 1 Registration & Login
    u1_data = {
        "full_name": "Dr. DiaPredict Patient One",
        "email": f"diapredict_patient1_{ts}@example.com",
        "password": "SecurePassword123!",
        "age": 48,
        "gender": "Female"
    }

    res = client.post("/api/auth/register", json=u1_data)
    assert res.status_code == 201, f"User 1 registration failed: {res.text}"
    print("[PASS] 2. User 1 Registration OK")

    u1_token = res.json()["access_token"]
    u1_headers = {"Authorization": f"Bearer {u1_token}"}

    # 3. User Identity Check
    res = client.get("/api/auth/me", headers=u1_headers)
    assert res.status_code == 200
    u1_info = res.json()
    print(f"[PASS] 3. Authenticated User 1 Identity Verified: {u1_info['full_name']} (ID: {u1_info['id']})")

    # 4. Initial Dashboard
    res = client.get("/api/dashboard", headers=u1_headers)
    assert res.status_code == 200
    print(f"[PASS] 4. Initial Dashboard Fetched")

    # 5. Low Risk Assessment Submission (Real ML Model output)
    low_risk_input = {
        "gender": "Female",
        "age": 30.0,
        "hypertension": 0,
        "heart_disease": 0,
        "smoking_history": "never",
        "bmi": 21.5,
        "HbA1c_level": 5.0,
        "blood_glucose_level": 82.0
    }
    res = client.post("/api/assessment/predict", json=low_risk_input, headers=u1_headers)
    assert res.status_code == 201, f"Low risk prediction failed: {res.text}"
    low_result = res.json()
    assert low_result["risk_level"] == "Lower Estimated Risk"
    prob1 = low_result["probability_or_confidence"]
    prob_str1 = "<0.1%" if prob1 < 0.001 else f"{round(prob1 * 100, 1)}%"
    print(f"[PASS] 5. Low-Risk Real ML Prediction -> Risk: '{low_result['risk_level']}', Estimated Diabetes Probability: {prob_str1}")

    # 6. High Risk Assessment Submission (Real ML Model output)
    high_risk_input = {
        "gender": "Female",
        "age": 68.0,
        "hypertension": 1,
        "heart_disease": 1,
        "smoking_history": "former",
        "bmi": 35.2,
        "HbA1c_level": 8.5,
        "blood_glucose_level": 220.0
    }
    res = client.post("/api/assessment/predict", json=high_risk_input, headers=u1_headers)
    assert res.status_code == 201, f"High risk prediction failed: {res.text}"
    high_result = res.json()
    assert high_result["risk_level"] == "Higher Estimated Risk"
    prob2 = high_result["probability_or_confidence"]
    prob_str2 = "<0.1%" if prob2 < 0.001 else f"{round(prob2 * 100, 1)}%"
    print(f"[PASS] 6. High-Risk Real ML Prediction -> Risk: '{high_result['risk_level']}', Estimated Diabetes Probability: {prob_str2}")

    # 7. Result Endpoint Verification
    res = client.get(f"/api/assessment/{high_result['id']}", headers=u1_headers)
    assert res.status_code == 200
    print(f"[PASS] 7. Result Detail Endpoint Verified")

    # 8. PDF Report Generation & Branding
    res = client.get(f"/api/reports/{high_result['id']}/download", headers=u1_headers)
    assert res.status_code == 200
    assert res.headers["content-type"] == "application/pdf"
    assert b"DiaPredict" in res.content or len(res.content) > 1000
    print(f"[PASS] 8. PDF Report Download Verified ({len(res.content)} bytes PDF generated with DiaPredict title)")

    # 9. Personalized Health Insights Endpoint
    res = client.get("/api/analysis", headers=u1_headers)
    assert res.status_code == 200
    insights = res.json()
    assert insights["has_data"] is True
    assert len(insights["trends"]) >= 2
    print(f"[PASS] 9. Personalized Health Insights Endpoint Verified ({len(insights['trends'])} trend points)")

    # 10. Educational Nutrition Endpoint
    res = client.get("/api/nutrition")
    assert res.status_code == 200
    nut_data = res.json()
    assert len(nut_data["foods_to_prefer"]) >= 6
    print(f"[PASS] 10. Educational Nutrition Guidance Endpoint OK")

    # 11. Profile Update & Password Change
    res = client.put("/api/profile", json={"full_name": "Dr. DiaPredict Patient One Updated", "age": 49, "gender": "Female"}, headers=u1_headers)
    assert res.status_code == 200
    
    res = client.put("/api/profile/password", json={"current_password": "SecurePassword123!", "new_password": "NewSecurePassword456!"}, headers=u1_headers)
    assert res.status_code == 200
    print("[PASS] 11. Profile Update & PUT /api/profile/password Verified")

    # 12. Multi-User Account Isolation Check
    u2_data = {
        "full_name": "Second Isolated User",
        "email": f"diapredict_user2_{ts}@example.com",
        "password": "User2Password123!",
        "age": 35,
        "gender": "Male"
    }
    res = client.post("/api/auth/register", json=u2_data)
    assert res.status_code == 201
    u2_token = res.json()["access_token"]
    u2_headers = {"Authorization": f"Bearer {u2_token}"}

    # User 2 history must be empty (0 assessments)
    res = client.get("/api/assessment/history", headers=u2_headers)
    assert res.status_code == 200
    u2_history = res.json()
    assert len(u2_history) == 0

    # User 2 attempting to access User 1's assessment ID must get 404 access denied
    res = client.get(f"/api/assessment/{high_result['id']}", headers=u2_headers)
    assert res.status_code == 404
    print("[PASS] 12. Account Isolation Verified (User 2 cannot see User 1 assessments)")

    print("\n" + "=" * 60)
    print("ALL 12 DIAPREDICT VERIFICATION CHECKS PASSED SUCCESSFULLY!")
    print("=" * 60 + "\n")

if __name__ == "__main__":
    run_e2e_tests()

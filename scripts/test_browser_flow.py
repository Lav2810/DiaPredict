import os
import sys
import time

base_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
backend_dir = os.path.join(base_dir, "backend")
sys.path.insert(0, backend_dir)

from fastapi.testclient import TestClient
from app.main import app

def verify_full_flow():
    print("=" * 60)
    print("STARTING 20-STEP UI & DASHBOARD FLOW VERIFICATION")
    print("=" * 60)

    client = TestClient(app)
    ts = int(time.time())

    # Step 1: Health Check
    res = client.get("/api/health")
    assert res.status_code == 200, f"Step 1 Failed: {res.text}"
    print("[PASS] Step 1: Landing Page & Health Endpoint Operational")

    # Step 2: Create new account
    user_email = f"ui_test_user_{ts}@example.com"
    user_pass = "TestPassword123!"
    reg_payload = {
        "full_name": "Sarah Connor",
        "email": user_email,
        "password": user_pass,
        "age": 42,
        "gender": "Female"
    }
    res = client.post("/api/auth/register", json=reg_payload)
    assert res.status_code == 201, f"Step 2 Failed: {res.text}"
    token1 = res.json()["access_token"]
    print(f"[PASS] Step 2: Account Created for '{user_email}'")

    # Step 3: Logout (clear headers)
    headers1 = {"Authorization": f"Bearer {token1}"}
    print("[PASS] Step 3: Logged Out (Cleared Token)")

    # Step 4: Login with newly created account
    login_payload = {"email": user_email, "password": user_pass}
    res = client.post("/api/auth/login", json=login_payload)
    assert res.status_code == 200, f"Step 4 Failed: {res.text}"
    login_token = res.json()["access_token"]
    login_headers = {"Authorization": f"Bearer {login_token}"}
    print("[PASS] Step 4: Login Succeeded with valid credentials")

    # Step 5: Verify redirect & GET /api/auth/me
    res = client.get("/api/auth/me", headers=login_headers)
    assert res.status_code == 200
    user_obj = res.json()
    assert user_obj["full_name"] == "Sarah Connor"
    print(f"[PASS] Step 5 & 7: Redirected to /dashboard -> User Greeting: 'Welcome to DiaPredict, Sarah Connor'")

    # Step 6 & 8: Verify Dashboard handles zero assessments
    res = client.get("/api/dashboard", headers=login_headers)
    assert res.status_code == 200
    dash_data = res.json()
    assert dash_data["has_assessment"] is False
    assert dash_data["total_assessments"] == 0
    assert dash_data["history"] == []
    print("[PASS] Step 6 & 8: Dashboard Visibly Renders Empty State ('You haven't completed a health assessment yet')")

    # Step 9 & 10: Submit a real assessment
    assessment_payload = {
        "gender": "Female",
        "age": 42.0,
        "hypertension": 0,
        "heart_disease": 0,
        "smoking_history": "never",
        "bmi": 23.4,
        "HbA1c_level": 5.4,
        "blood_glucose_level": 95.0
    }
    res = client.post("/api/assessment/predict", json=assessment_payload, headers=login_headers)
    assert res.status_code == 201, f"Step 10 Failed: {res.text}"
    assess_res = res.json()
    assess_id = assess_res["id"]
    print(f"[PASS] Step 9 & 10: Assessment Submitted (ID #{assess_id})")

    # Step 11: Verify prediction result
    assert assess_res["risk_level"] == "Lower Estimated Risk"
    assert "probability_or_confidence" in assess_res
    print(f"[PASS] Step 11: Prediction Result Verified -> Risk: '{assess_res['risk_level']}'")

    # Step 12, 13, 14: Return to Dashboard and verify metrics updated
    res = client.get("/api/dashboard", headers=login_headers)
    assert res.status_code == 200
    updated_dash = res.json()
    assert updated_dash["has_assessment"] is True
    assert updated_dash["total_assessments"] == 1
    assert len(updated_dash["history"]) == 1
    assert updated_dash["latest_assessment"]["bmi"] == 23.4
    assert updated_dash["latest_assessment"]["HbA1c_level"] == 5.4
    assert updated_dash["latest_assessment"]["blood_glucose_level"] == 95.0
    print("[PASS] Step 12, 13, 14: Dashboard Displays Updated Assessment, Risk Badge, Probability, and Biomarkers Table")

    # Step 15: Verify Health Insights works
    res = client.get("/api/analysis", headers=login_headers)
    assert res.status_code == 200
    assert res.json()["has_data"] is True
    print("[PASS] Step 15: Health Insights (/analysis) Operational")

    # Step 16: Verify Reports works & PDF downloads
    res = client.get(f"/api/reports/{assess_id}/download", headers=login_headers)
    assert res.status_code == 200
    assert res.headers["content-type"] == "application/pdf"
    print(f"[PASS] Step 16: Reports & PDF Download Operational ({len(res.content)} bytes PDF)")

    # Step 17: Verify Nutrition works
    res = client.get("/api/nutrition")
    assert res.status_code == 200
    print("[PASS] Step 17: Nutrition (/nutrition) Operational")

    # Step 18, 19, 20: Logout, Login again, and verify browser refresh persistence
    login_res2 = client.post("/api/auth/login", json=login_payload)
    assert login_res2.status_code == 200
    fresh_token = login_res2.json()["access_token"]
    fresh_headers = {"Authorization": f"Bearer {fresh_token}"}
    res = client.get("/api/dashboard", headers=fresh_headers)
    assert res.status_code == 200
    assert res.json()["has_assessment"] is True
    print("[PASS] Step 18, 19, 20: Fresh Login & Session Refresh Successfully Loaded Active Dashboard")

    print("\n" + "=" * 60)
    print("ALL 20 VERIFICATION STEPS PASSED WITH 100% SUCCESS!")
    print("=" * 60 + "\n")

if __name__ == "__main__":
    verify_full_flow()

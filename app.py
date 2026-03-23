from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import pickle
import numpy as np
import os
from datetime import datetime, timedelta

app = FastAPI(title="Disease Prediction API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load models safely
def load_model(path):
    if os.path.exists(path):
        with open(path, 'rb') as f:
            return pickle.load(f)
    print(f"Warning: Model {path} not found. Ensure train_models.py is run.")
    return None

diabetes_model = load_model('models/diabetes_model.pkl')
heart_model = load_model('models/heart_model.pkl')

class DiabetesData(BaseModel):
    pregnancies: float
    glucose: float
    bloodpressure: float
    skinthickness: float
    insulin: float
    bmi: float
    dpf: float
    age: float

class HeartData(BaseModel):
    age: float
    sex: float
    chest_pain_type: float
    resting_bp: float
    cholesterol: float
    fasting_bs: float
    resting_ecg: float
    max_hr: float
    exercise_angina: float
    oldpeak: float
    st_slope: float

class PeriodData(BaseModel):
    last_period_date: str
    cycle_length: int
    period_duration: int

@app.post("/predict/diabetes")
async def predict_diabetes(data: DiabetesData):
    if diabetes_model is None:
        raise HTTPException(status_code=500, detail="Model not found. Please train the model first.")
    try:
        features = np.array([[data.pregnancies, data.glucose, data.bloodpressure, 
                              data.skinthickness, data.insulin, data.bmi, 
                              data.dpf, data.age]])
        
        prediction = diabetes_model.predict(features)[0]
        prob = diabetes_model.predict_proba(features)[0].max() if hasattr(diabetes_model, 'predict_proba') else 0.8
        
        result = "Positive for Diabetes" if prediction == 1 else "Negative for Diabetes"
        return {
            "prediction": int(prediction), 
            "result": result, 
            "confidence": round(float(prob) * 100, 2),
            "disease": "Diabetes"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/predict/heart")
async def predict_heart(data: HeartData):
    if heart_model is None:
        raise HTTPException(status_code=500, detail="Model not found. Please train the model first.")
    try:
        features = np.array([[data.age, data.sex, data.chest_pain_type, data.resting_bp, 
                              data.cholesterol, data.fasting_bs, data.resting_ecg, 
                              data.max_hr, data.exercise_angina, data.oldpeak, data.st_slope]])
        
        prediction = heart_model.predict(features)[0]
        prob = heart_model.predict_proba(features)[0].max() if hasattr(heart_model, 'predict_proba') else 0.8
        
        result = "High Risk of Heart Disease" if prediction == 1 else "Low Risk of Heart Disease"
        return {
            "prediction": int(prediction), 
            "result": result, 
            "confidence": round(float(prob) * 100, 2),
            "disease": "Heart Disease"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))

@app.post("/predict/period")
async def predict_period(data: PeriodData):
    try:
        last_date = datetime.strptime(data.last_period_date, "%Y-%m-%d")
        
        next_period_start = last_date + timedelta(days=data.cycle_length)
        next_period_end = next_period_start + timedelta(days=data.period_duration)
        
        ovulation_date = next_period_start - timedelta(days=14)
        fertile_window_start = ovulation_date - timedelta(days=5)
        fertile_window_end = ovulation_date + timedelta(days=1)
        
        return {
            "result": "Cycle Predicted Successfully",
            "next_period_start": next_period_start.strftime("%B %d, %Y"),
            "next_period_end": next_period_end.strftime("%B %d, %Y"),
            "ovulation_date": ovulation_date.strftime("%B %d, %Y"),
            "fertile_window": f"{fertile_window_start.strftime('%b %d')} - {fertile_window_end.strftime('%b %d, %Y')}"
        }
    except Exception as e:
        raise HTTPException(status_code=400, detail="Invalid date format or calculation error")

# Will mount static files at the end to serve the UI
if os.path.exists("frontend/index.html"):
    app.mount("/", StaticFiles(directory="frontend", html=True), name="frontend")

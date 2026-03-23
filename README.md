# HealthSense AI - Early Disease Diagnosis System 🩸❤️

A machine learning-powered web application for early diagnosis and risk assessment of Diabetes and Heart Disease. 

## 🌟 Key Features
- **Machine Learning Models**: Employs `scikit-learn` Random Forest Classifiers for robust and accurate predictions.
- **FastAPI Backend**: A high-performance, asynchronous REST API to serve predictions instantly.
- **Premium UI**: Advanced, modern interface featuring smooth animations, dynamic glassmorphism, and a meticulously crafted dark theme using vanilla HTML, CSS, and JS.
- **Real-Time Confidence Scoring**: Provides AI confidence percentage for each diagnosis.

## 🛠️ Technology Stack
- **Backend:** Python, FastAPI, Uvicorn, scikit-learn, joblib
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **Data:** Synthetic generated health data using make_classification (for prototyping and demonstration)

## 🚀 Getting Started

### 1. Requirements
Ensure you have **Python 3.11+** installed on your system.

### 2. Setup Virtual Environment
Open your terminal in the project root:
```powershell
python -m venv venv
.\venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Train the Models
Generate the initial `.pkl` model files:
```powershell
python train_models.py
```

### 4. Run the Application
Start the Uvicorn server:
```powershell
uvicorn app:app --reload
```

Then, visit [http://127.0.0.1:8000](http://127.0.0.1:8000) in your web browser.

## 📁 Project Structure
```text
disease prediction system/
│
├── app.py                # FastAPI server and endpoints
├── train_models.py       # Script to train Scikit-Learn models
├── requirements.txt      # Python dependencies
├── models/               # Generated .pkl model files
│   ├── diabetes_model.pkl
│   └── heart_model.pkl
└── frontend/             # Premium User Interface
    ├── index.html
    ├── style.css
    └── script.js
```

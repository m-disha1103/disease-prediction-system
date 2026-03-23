import os
import pickle
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.datasets import make_classification

def train_and_save_models():
    os.makedirs('models', exist_ok=True)
    
    print("Generating synthetic data and training Diabetes prediction model...")
    # Diabetes: 8 features
    X_d, y_d = make_classification(n_samples=2000, n_features=8, n_informative=5, n_redundant=2, random_state=42)
    clf_diabetes = RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42)
    clf_diabetes.fit(X_d, y_d)
    
    with open('models/diabetes_model.pkl', 'wb') as f:
        pickle.dump(clf_diabetes, f)
        
    print("Generating synthetic data and training Heart Disease prediction model...")
    # Heart Disease: 11 features
    X_h, y_h = make_classification(n_samples=2000, n_features=11, n_informative=7, n_redundant=3, random_state=42)
    clf_heart = RandomForestClassifier(n_estimators=100, max_depth=10, random_state=42)
    clf_heart.fit(X_h, y_h)
    
    with open('models/heart_model.pkl', 'wb') as f:
        pickle.dump(clf_heart, f)

    print("Models trained and saved successfully in 'models' directory.")

if __name__ == "__main__":
    train_and_save_models()

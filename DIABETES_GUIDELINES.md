# Clinical Guidelines for Diabetes Diagnosis and Management
**Reference Standard:** American Diabetes Association (ADA) Standards of Care 2024
**Project Context:** HR Software Co. Health Diagnostic System

## 1. Diagnostic Thresholds
The following criteria are used to determine the glycemic status of a patient based on plasma glucose levels:

| Category      | Fasting Plasma Glucose (FPG) | 2-Hour Plasma Glucose (OGTT) |
| :------------ | :--------------------------- | :--------------------------- |
| **Normal** | < 100 mg/dL                  | < 140 mg/dL                  |
| **Prediabetes**| 100 – 125 mg/dL              | 140 – 199 mg/dL              |
| **Diabetes** | ≥ 126 mg/dL                  | ≥ 200 mg/dL                  |

## 2. Risk Factor Assessment (Pima Dataset Metrics)
In addition to glucose, the following biomarkers are identified as significant predictors of Type 2 Diabetes:

* **BMI (Body Mass Index):** High risk identified at ≥ 30 kg/m² (Obesity).
* **Blood Pressure:** Diastolic pressure ≥ 90 mmHg indicates hypertension, often comorbid with diabetes.
* **Age:** Risk significantly increases for individuals aged > 45 years.
* **Family History:** Captured via the *Diabetes Pedigree Function*, calculating genetic predisposition.



## 3. Automated Reasoning Logic
The system implements a **Logistic Regression** model trained on the Pima Indians Diabetes dataset. The model generates a probability score (0-100%).

* **Positive Diagnosis (≥ 50%):** Indicates high statistical correlation with diabetic patterns.
* **Clinical Justification:** If Glucose is ≥ 126 mg/dL, the system overrides purely statistical data to provide a "High Risk" warning regardless of other factors.

## 4. Lifestyle Intervention Recommendations
Following a positive screening, the system suggests the following ADA-recommended interventions:

1.  **Physical Activity:** Minimum 150 minutes/week of moderate-intensity aerobic activity.
2.  **Medical Nutrition Therapy:** Focus on whole grains, legumes, nuts, fruits, and vegetables, and minimize refined and processed foods.
3.  **Weight Management:** Target a 5–7% reduction in body weight for overweight individuals to improve insulin sensitivity.
4.  **Pharmacological Referral:** Patients meeting diabetic thresholds must be referred for a Glycated Hemoglobin (A1C) test.

---
**Disclaimer:** This system is a decision-support tool for educational and screening purposes. Final diagnosis must be performed by a licensed medical professional through laboratory verification.
export const analyzeDiabetes = (data) => {
  // 1. Model Parameters (Extracted from Logistic Regression on diabetes.csv)
  const weights = {
    preg: 0.4138,
    glu: 1.134,
    bp: -0.1067,
    st: 0.0353,
    ins: -0.0937,
    bmi: 0.6354,
    dpf: 0.2867,
    age: 0.1534,
  };
  const intercept = -0.8577;
  const means = {
    preg: 3.84,
    glu: 121.65,
    bp: 72.38,
    st: 29.1,
    ins: 140.67,
    bmi: 32.45,
    dpf: 0.47,
    age: 33.24,
  };
  const stds = {
    preg: 3.36,
    glu: 30.41,
    bp: 12.08,
    st: 8.78,
    ins: 86.32,
    bmi: 6.87,
    dpf: 0.33,
    age: 11.75,
  };

  // 2. Statistical Probability Calculation
  let z = intercept;
  for (let key in weights) {
    const standardizedValue = (data[key] - means[key]) / stds[key];
    z += weights[key] * standardizedValue;
  }
  const probability = 1 / (1 + Math.exp(-z));
  const statsConfidence = Math.round(probability * 100);

  // 3. Clinical Rule Engine & Reasoning
  let reasoning = [];
  let suggestions = [];
  let status = "Negative"; // Default
  let severity = "Normal"; // Normal, Warning, Critical

  // --- GLUCOSE LOGIC (The primary driver) ---
  if (data.glu >= 200) {
    status = "Positive";
    severity = "Critical";
    reasoning.push(
      "CRITICAL: Random Glucose ≥200 mg/dL indicates severe Hyperglycemia.",
    );
    suggestions.push(
      "Emergency medical evaluation required to prevent Ketoacidosis (DKA).",
    );
  } else if (data.glu >= 126) {
    status = "Positive";
    severity = "High";
    reasoning.push(
      "High Risk: Fasting Glucose ≥126 mg/dL meets ADA criteria for Diabetes.",
    );
  } else if (data.glu >= 100) {
    severity = "Warning";
    reasoning.push(
      "Prediabetes Alert: Glucose between 100-125 mg/dL suggests impaired fasting glucose.",
    );
    suggestions.push("Adopt a low-glycemic diet and re-test A1C in 3 months.");
  } else if (data.glu < 70) {
    severity = "Critical";
    reasoning.push(
      "EMERGENCY: Hypoglycemia detected (Glucose <70 mg/dL). Risk of fainting or coma.",
    );
    suggestions.push(
      "Consume 15g of fast-acting carbs (juice/glucose tabs) immediately.",
    );
  }

  // --- BMI & LIFESTYLE LOGIC ---
  if (data.bmi >= 30) {
    reasoning.push(
      `Obesity Factor: BMI of ${data.bmi} is a significant driver for insulin resistance.`,
    );
    suggestions.push(
      "Weight management program recommended (target 7% weight loss).",
    );
  }

  // --- MODEL VS CLINICAL CONSISTENCY ---
  const modelPredictsDiabetic = probability > 0.5;

  // If the model and clinical rules disagree, we explain why
  if (modelPredictsDiabetic && data.glu < 100) {
    reasoning.push(
      "Note: Statistical markers (BMI/Age/Genetics) suggest high lifetime risk despite currently normal glucose.",
    );
  }

  // 4. Final Recommendations based on status
  if (status === "Positive") {
    suggestions.unshift(
      "Consult an endocrinologist for comprehensive diagnostic testing (A1C/OGTT).",
    );
  } else {
    suggestions.push(
      "Maintain a balanced diet and 150 min of weekly exercise.",
    );
  }

  return {
    isDiabetic:
      status === "Positive" || (modelPredictsDiabetic && severity !== "Normal"),
    status,
    severity,
    confidence: `${statsConfidence}%`,
    reasoning,
    suggestions: [...new Set(suggestions)], // Remove duplicates
  };
};

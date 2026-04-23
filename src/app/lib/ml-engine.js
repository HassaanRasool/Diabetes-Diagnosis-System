export const analyzeDiabetes = (data) => {
  // -------------------------------
  // 1. Model Parameters
  // -------------------------------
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

  // -------------------------------
  // 2. Statistical Model
  // -------------------------------
  let z = intercept;

  for (let key in weights) {
    const standardized = (data[key] - means[key]) / stds[key];
    z += weights[key] * standardized;
  }

  const probability = 1 / (1 + Math.exp(-z));
  const confidence = Math.round(probability * 100);

  // -------------------------------
  // 3. Clinical Rule Engine
  // -------------------------------
  let reasoning = [];
  let suggestions = [];
  let flags = [];

  let status = "Negative";
  let severityScore = 0; // numeric for priority

  const setSeverity = (level, score) => {
    if (score > severityScore) {
      severityScore = score;
      severity = level;
    }
  };

  let severity = "Normal";

  // -------------------------------
  // GLUCOSE
  // -------------------------------
  if (data.glu >= 200) {
    status = "Positive";
    setSeverity("Critical", 4);
    flags.push("SEVERE_HYPERGLYCEMIA");
    reasoning.push("Glucose ≥200 mg/dL indicates severe hyperglycemia.");
    suggestions.push("Seek immediate emergency medical care.");
  } else if (data.glu >= 126) {
    status = "Positive";
    setSeverity("High", 3);
    flags.push("DIABETIC_RANGE");
    reasoning.push("Glucose ≥126 mg/dL meets diabetes diagnostic threshold.");
  } else if (data.glu >= 100) {
    setSeverity("Warning", 2);
    flags.push("PREDIABETES");
    reasoning.push("Glucose 100–125 mg/dL indicates prediabetes.");
    suggestions.push("Reduce sugar intake and monitor glucose regularly.");
  } else if (data.glu < 70) {
    setSeverity("Critical", 4);
    flags.push("HYPOGLYCEMIA");
    reasoning.push("Glucose <70 mg/dL indicates hypoglycemia.");
    suggestions.push("Apply 15g glucose rule and recheck in 15 minutes.");
  }

  // -------------------------------
  // BLOOD PRESSURE
  // -------------------------------
  if (data.bp >= 90) {
    setSeverity("High", 3);
    flags.push("HYPERTENSION_STAGE_2");
    reasoning.push("Diastolic BP ≥90 mmHg (Hypertension Stage 2).");
    suggestions.push("Consult physician for cardiovascular evaluation.");
  } else if (data.bp >= 80) {
    setSeverity("Warning", 2);
    flags.push("HYPERTENSION_STAGE_1");
    reasoning.push("Diastolic BP 80–89 mmHg (Elevated).");
  } else if (data.bp < 60 && data.bp > 0) {
    setSeverity("Warning", 2);
    flags.push("HYPOTENSION");
    reasoning.push("Low BP may cause dizziness or fatigue.");
  }

  // -------------------------------
  // BMI
  // -------------------------------
  if (data.bmi >= 30) {
    flags.push("OBESITY");
    reasoning.push("BMI ≥30 indicates obesity (metabolic risk factor).");
    suggestions.push("Adopt structured weight management plan.");
  } else if (data.bmi < 18.5 && data.bmi > 0) {
    flags.push("UNDERWEIGHT");
    reasoning.push("BMI <18.5 may indicate nutritional deficiency.");
  }

  // -------------------------------
  // AGE / CONTEXT
  // -------------------------------
  if (data.age > 45 && data.glu >= 100) {
    flags.push("AGE_RISK");
    reasoning.push("Age >45 increases metabolic risk.");
  }

  if (data.preg > 5) {
    flags.push("GESTATIONAL_HISTORY");
    reasoning.push("High pregnancy count linked to elevated T2D risk.");
  }

  // -------------------------------
  // FINAL DECISION
  // -------------------------------
  const modelPositive = probability > 0.5;

  const isDiabetic =
    status === "Positive" || (modelPositive && data.glu >= 100);

  // -------------------------------
  // DEFAULT SUGGESTIONS
  // -------------------------------
  suggestions.push(
    "Maintain at least 150 minutes of moderate aerobic activity weekly.",
  );

  // Remove duplicates
  suggestions = [...new Set(suggestions)];

  // -------------------------------
  // FINAL OUTPUT
  // -------------------------------
  return {
    isDiabetic,
    status,
    severity,
    confidence: `${confidence}%`,
    probability: Number(probability.toFixed(4)),

    reasoning,
    suggestions,

    flags, // 🔥 useful for UI badges / PDF highlighting

    summary: {
      riskLevel: severity,
      keyConcern: reasoning[0] || "No major abnormalities detected",
    },
  };
};

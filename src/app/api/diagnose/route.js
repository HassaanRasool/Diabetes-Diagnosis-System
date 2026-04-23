import { NextResponse } from "next/server";
import { analyzeDiabetes } from "@/app/lib/ml-engine";

/**
 * Clinical Validation Schema
 */
const VALIDATION_SCHEMA = {
  glu: { min: 10, max: 600, label: "Glucose" },
  bmi: { min: 5, max: 100, label: "BMI" },
  age: { min: 1, max: 125, label: "Age" },
  bp: { min: 20, max: 300, label: "Blood Pressure" },
  preg: { min: 0, max: 25, label: "Pregnancies" },
  st: { min: 0, max: 120, label: "Skin Thickness" },
  ins: { min: 0, max: 1000, label: "Insulin" },
  dpf: { min: 0, max: 5, label: "Diabetes Pedigree Function" },
};

/**
 * Utility: Validate and sanitize input
 */
function validateInput(body) {
  const cleaned = {};
  const errors = [];

  for (const field in VALIDATION_SCHEMA) {
    const { min, max, label } = VALIDATION_SCHEMA[field];
    const rawValue = body[field];

    // Missing field
    if (rawValue === undefined || rawValue === null || rawValue === "") {
      errors.push(`${label} is required`);
      continue;
    }

    const num = Number(rawValue);

    // Invalid number
    if (!Number.isFinite(num)) {
      errors.push(`${label} must be a valid number`);
      continue;
    }

    // Range validation
    if (num < min || num > max) {
      errors.push(`${label} must be between ${min} and ${max}`);
      continue;
    }

    cleaned[field] = num;
  }

  return { cleaned, errors };
}

/**
 * API Route Handler
 */
export async function POST(request) {
  try {
    const body = await request.json();

    // 1. Validate Input
    const { cleaned, errors } = validateInput(body);

    if (errors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation Error",
          details: errors,
        },
        { status: 400 },
      );
    }

    // 2. Run Diagnostic Engine
    let diagnosticReport;
    try {
      diagnosticReport = analyzeDiabetes(cleaned);
    } catch (engineError) {
      console.error("ML Engine Error:", engineError);

      return NextResponse.json(
        {
          success: false,
          error: "Analysis Failure",
          details: "Unable to process clinical data at this time.",
        },
        { status: 500 },
      );
    }

    // 3. Return Response
    return NextResponse.json(
      {
        success: true,
        data: diagnosticReport,
        meta: {
          timestamp: new Date().toISOString(),
          version: "1.0.0",
        },
      },
      {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Cache-Control": "no-store",
        },
      },
    );
  } catch (error) {
    console.error("API Fatal Error:", error);

    return NextResponse.json(
      {
        success: false,
        error: "Internal Server Error",
        details: "Unexpected system failure.",
      },
      { status: 500 },
    );
  }
}

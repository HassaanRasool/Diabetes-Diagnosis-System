import { NextResponse } from "next/server";
import { analyzeDiabetes } from "@/app/lib/ml-engine";

/**
 * Professional API Route for Diabetes Diagnosis
 * Implements strict type checking and range validation for clinical safety.
 */
export async function POST(request) {
  try {
    const body = await request.json();

    // 1. Define required fields and their valid physical ranges
    const validationSchema = {
      glu: { min: 10, max: 600 },
      bmi: { min: 5, max: 100 },
      age: { min: 1, max: 125 },
      bp: { min: 20, max: 300 },
      preg: { min: 0, max: 25 },
      st: { min: 0, max: 120 },
      ins: { min: 0, max: 1000 },
      dpf: { min: 0, max: 5 },
    };

    const cleanData = {};

    // 2. Perform Type Checking and Sanitization
    for (const field in validationSchema) {
      const value = body[field];
      const { min, max } = validationSchema[field];

      // Check if missing
      if (value === undefined || value === null || value === "") {
        return NextResponse.json(
          { error: `Missing required clinical biomarker: ${field}` },
          { status: 400 },
        );
      }

      const numValue = Number(value);

      // Check for non-numeric data or physically impossible values
      if (isNaN(numValue) || numValue < min || numValue > max) {
        return NextResponse.json(
          {
            error: `Invalid value for ${field}. Must be a number between ${min} and ${max}.`,
          },
          { status: 400 },
        );
      }

      cleanData[field] = numValue;
    }

    // 3. Execute Analysis through the Hybrid Engine
    // (Statistical Model + Clinical ADA Guidelines)
    const diagnosticReport = analyzeDiabetes(cleanData);

    // 4. Return the structured medical report
    return NextResponse.json(diagnosticReport, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "no-store, max-age=0", // Clinical data should not be cached
      },
    });
  } catch (error) {
    console.error("Diagnostic API Error Log:", error);

    return NextResponse.json(
      {
        error: "Internal Processing Error",
        details: "The diagnostic engine encountered an unexpected error.",
      },
      { status: 500 },
    );
  }
}

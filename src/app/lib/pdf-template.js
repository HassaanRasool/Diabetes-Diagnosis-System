import { Document, Page, Text, View, StyleSheet, Font, Image } from "@react-pdf/renderer";

// Define professional fonts (using standard ones for compatibility, but we can structure them well)
const styles = StyleSheet.create({
  page: {
    padding: 40,
    backgroundColor: "#f8fafc", // slate-50
    fontFamily: "Helvetica",
    color: "#0f172a", // slate-900
  },
  
  // Header Section
  headerCard: {
    padding: 30,
    borderRadius: 20,
    marginBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#e2e8f0",
  },
  
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 10,
    fontSize: 9,
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    marginBottom: 15,
    alignSelf: "flex-start",
  },
  
  confidenceLabel: {
    fontSize: 8,
    color: "#94a3b8",
    fontWeight: "bold",
    textTransform: "uppercase",
    letterSpacing: 1,
    textAlign: "right",
  },
  
  confidenceValue: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "right",
    color: "#334155",
  },
  
  title: {
    fontSize: 32,
    fontWeight: "heavy",
    marginBottom: 8,
  },
  
  subtitle: {
    fontSize: 12,
    fontWeight: "medium",
    color: "#64748b",
  },

  // Content Sections
  section: {
    marginBottom: 25,
  },
  
  sectionHeader: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: 2,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f1f5f9",
    paddingBottom: 4,
  },
  
  reasoningCard: {
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    flexDirection: "row",
    gap: 12,
  },
  
  stepNumber: {
    width: 20,
    height: 20,
    borderRadius: 10,
    fontSize: 10,
    fontWeight: "bold",
    textAlign: "center",
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 4,
  },
  
  reasoningText: {
    fontSize: 11,
    lineHeight: 1.5,
    color: "#334155",
    flex: 1,
  },
  
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  
  suggestionCard: {
    width: "48%",
    backgroundColor: "#ffffff",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#3b82f6",
  },
  
  suggestionText: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#475569",
  },

  // Footer
  footer: {
    marginTop: "auto",
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: "#f1f5f9",
    textAlign: "center",
  },
  
  footerText: {
    fontSize: 8,
    color: "#94a3b8",
    lineHeight: 1.6,
  }
});

// Color Mapping for Severity
const getTheme = (severity) => {
  switch (severity) {
    case "Critical":
      return { bg: "#fef2f2", accent: "#fecaca", text: "#b91c1c", badgeText: "#7f1d1d", label: "Critical Action Required" };
    case "High":
      return { bg: "#fff7ed", accent: "#fed7aa", text: "#c2410c", badgeText: "#7c2d12", label: "High Risk Detected" };
    case "Warning":
      return { bg: "#fffbeb", accent: "#fde68a", text: "#b45309", badgeText: "#78350f", label: "Warning / Pre-Diabetes" };
    default:
      return { bg: "#ecfdf5", accent: "#a7f3d0", text: "#047857", badgeText: "#064e3b", label: "Healthy Profile" };
  }
};

export const DiagnosticPDF = ({ data }) => {
  const theme = getTheme(data.severity);
  
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* HEADER SECTION */}
        <View style={[styles.headerCard, { backgroundColor: theme.bg }]}>
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 20 }}>
            <Image src="/logo.jpeg" style={{ width: 40, height: 40, borderRadius: 8 }} />
            <View>
              <Text style={styles.confidenceLabel}>Model Confidence</Text>
              <Text style={styles.confidenceValue}>{data.confidence}</Text>
            </View>
          </View>
          
          <View style={[styles.badge, { backgroundColor: theme.accent, color: theme.badgeText }]}>
            <Text>{theme.label}</Text>
          </View>
          
          <Text style={[styles.title, { color: "#0f172a" }]}>
            {data.severity === "Critical" && data.status === "Negative"
              ? "Hypoglycemia Alert"
              : data.status === "Positive"
                ? "Diabetes Positive"
                : "Diabetes Negative"}
          </Text>
          <Text style={[styles.subtitle, { color: theme.text }]}>
            Clinical Assessment Status: {data.severity}
          </Text>
        </View>

        {/* REASONING SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Clinical Reasoning</Text>
          {data.reasoning?.map((item, i) => (
            <View key={i} style={styles.reasoningCard}>
              <View style={[styles.stepNumber, { backgroundColor: theme.accent, color: theme.text }]}>
                <Text>{i + 1}</Text>
              </View>
              <Text style={styles.reasoningText}>{item}</Text>
            </View>
          ))}
        </View>

        {/* ROADMAP SECTION */}
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Professional Roadmap</Text>
          <View style={styles.grid}>
            {data.suggestions?.map((item, i) => (
              <View key={i} style={styles.suggestionCard}>
                <View style={styles.dot} />
                <Text style={styles.suggestionText}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* FOOTER */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>
            GlucoAI Diagnostic Terminal • Generated on {new Date().toLocaleDateString()}
          </Text>
          <Text style={styles.footerText}>
            This report is a screening tool and does not constitute a final medical diagnosis.
          </Text>
        </View>
      </Page>
    </Document>
  );
};

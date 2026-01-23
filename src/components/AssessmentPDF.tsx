// src/components/AssessmentPDF.tsx
import React from 'react';
import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';
import type { AnalysisResult, CareerRecommendation } from '../types';

const styles = StyleSheet.create({
  page: { padding: 20, fontSize: 12 },
  section: { marginBottom: 10 },
  header: { fontSize: 18, marginBottom: 10, fontWeight: 'bold' },
  title: { fontSize: 14, fontWeight: 'bold', marginBottom: 4 },
  text: { marginBottom: 4 },
  listItem: { marginLeft: 10, marginBottom: 2 },
});

interface AssessmentPDFProps {
  result: AnalysisResult;
}

export const AssessmentPDF: React.FC<AssessmentPDFProps> = ({ result }) => (
  <Document>
    <Page style={styles.page}>
      <Text style={styles.header}>Your Professional Blueprint</Text>

      <View style={styles.section}>
        <Text style={styles.title}>Executive Summary</Text>
        <Text style={styles.text}>{result.summary}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Your Secret Weapon</Text>
        <Text style={styles.text}>{result.unfairAdvantage.title}</Text>
        <Text style={styles.text}>{result.unfairAdvantage.description}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Things to Work On</Text>
        <Text style={styles.text}>{result.roadblockAnalysis.roadblock}</Text>
        <Text style={styles.text}>{result.roadblockAnalysis.potentialOutcome}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.title}>Recommendations</Text>
        {result.recommendations.map((rec: CareerRecommendation, idx) => (
          <View key={idx} style={{ marginBottom: 6 }}>
            <Text style={styles.listItem}>
              {idx === 0 ? 'Top Recommendation: ' : `Alternative ${idx + 1}: `}
              {rec.title} ({rec.matchPercentage}% Match)
            </Text>
            <Text style={styles.listItem}>Difficulty: {rec.difficulty}</Text>
            {rec.avgSalaryMetro && <Text style={styles.listItem}>Salary (Metro): {rec.avgSalaryMetro}</Text>}
            {rec.avgSalaryProvince && <Text style={styles.listItem}>Salary (Province): {rec.avgSalaryProvince}</Text>}
            {rec.skillsNeeded && rec.skillsNeeded.length > 0 && (
              <Text style={styles.listItem}>Core Skills: {rec.skillsNeeded.join(', ')}</Text>
            )}
          </View>
        ))}
      </View>
    </Page>
  </Document>
);

import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import type { AnalysisResult, CareerRecommendation } from '../types';

// Optional: register fonts
Font.register({
  family: 'Roboto',
  fonts: [
    { src: 'https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Me5Q.ttf' }, // regular
    { src: 'https://fonts.gstatic.com/s/roboto/v30/KFOkCnqEu92Fr1Mu51xIIzc.ttf', fontWeight: 'bold' },
    { src: 'https://fonts.gstatic.com/s/roboto/v30/KFOlCnqEu92Fr1MmWUlfBBc9.ttf', fontStyle: 'italic' },
  ],
});

// Define styles
const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontFamily: 'Roboto',
    backgroundColor: '#f8f8f8',
    color: '#111',
  },
  section: {
    marginBottom: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
    textTransform: 'uppercase',
    color: '#1f2937', // slate-800
  },
  subHeader: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#111',
    textTransform: 'uppercase',
  },
  summaryBox: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb', // slate-200
    backgroundColor: '#ffffff',
    marginBottom: 16,
  },
  summaryText: {
    fontSize: 12,
    lineHeight: 1.5,
    fontStyle: 'italic',
  },
  recommendationCard: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
    backgroundColor: '#ffffff',
    marginBottom: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 6,
    color: '#111827', // slate-900
  },
  reasoning: {
    fontSize: 11,
    fontStyle: 'italic',
    marginBottom: 6,
    color: '#374151', // slate-700
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#111827',
  },
  value: {
    fontSize: 10,
    color: '#111827',
  },
});

// Component to render a single recommendation
const RecommendationPDFCard: React.FC<{ rec: CareerRecommendation; isTop?: boolean }> = ({ rec, isTop = false }) => (
  <View style={styles.recommendationCard}>
    {isTop && <Text style={{ ...styles.subHeader, color: '#0ea5e9' }}>Top Recommendation</Text>}
    <Text style={styles.title}>{rec.title}</Text>
    <Text style={styles.reasoning}>"{rec.reasoning}"</Text>

    <View style={styles.row}>
      <Text style={styles.label}>Difficulty:</Text>
      <Text style={styles.value}>{rec.difficulty}</Text>
    </View>
    <View style={styles.row}>
      <Text style={styles.label}>Salary (Metro / Province):</Text>
      <Text style={styles.value}>
        {rec.avgSalaryMetro ?? 'N/A'} / {rec.avgSalaryProvince ?? 'N/A'}
      </Text>
    </View>
    {rec.skillsNeeded && rec.skillsNeeded.length > 0 && (
      <View style={{ marginTop: 4 }}>
        <Text style={styles.label}>Core Skills:</Text>
        <Text style={styles.value}>{rec.skillsNeeded.join(', ')}</Text>
      </View>
    )}
  </View>
);

interface Props {
  result: AnalysisResult;
}

const AssessmentPDF: React.FC<Props> = ({ result }) => {
  const [primaryRec, ...secondaryRecs] = result.recommendations;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.header}>Professional Blueprint</Text>

        {/* Executive Summary */}
        <View style={styles.section}>
          <Text style={styles.subHeader}>Executive Summary</Text>
          <View style={styles.summaryBox}>
            <Text style={styles.summaryText}>"{result.summary}"</Text>
          </View>
        </View>

        {/* Secret Weapon & Roadblocks */}
        <View style={{ ...styles.section, flexDirection: 'row', justifyContent: 'space-between' }}>
          <View style={{ width: '48%' }}>
            <Text style={styles.subHeader}>Your Secret Weapon</Text>
            <Text style={styles.value}>{result.unfairAdvantage.title}</Text>
            <Text style={styles.reasoning}>{result.unfairAdvantage.description}</Text>
          </View>
          <View style={{ width: '48%' }}>
            <Text style={styles.subHeader}>Things to Work On</Text>
            <Text style={styles.value}>{result.roadblockAnalysis.roadblock}</Text>
            <Text style={styles.reasoning}>{result.roadblockAnalysis.potentialOutcome}</Text>
          </View>
        </View>

        {/* Primary Recommendation */}
        {primaryRec && <RecommendationPDFCard rec={primaryRec} isTop />}

        {/* Alternative Recommendations */}
        {secondaryRecs.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.subHeader}>Alternative Trajectories</Text>
            {secondaryRecs.map((rec, idx) => (
              <RecommendationPDFCard key={idx} rec={rec} />
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
};

export default AssessmentPDF;

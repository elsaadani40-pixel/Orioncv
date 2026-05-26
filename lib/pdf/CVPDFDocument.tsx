import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import fs from 'fs';
import path from 'path';

const fontPath = path.join(process.cwd(), 'public/fonts/NotoSansArabic-Regular.ttf');
if (fs.existsSync(fontPath)) {
  Font.register({
    family: 'Noto Sans Arabic',
    src: fontPath,
  });
} else {
  Font.register({
    family: 'Noto Sans Arabic',
    src: 'https://fonts.gstatic.com/ea/notosansarabic/v1/NotoSansArabic-Regular.ttf',
  });
}

const styles = StyleSheet.create({
  page: { padding: 40, fontFamily: 'Noto Sans Arabic', fontSize: 10, lineHeight: 1.5 },
  header: { textAlign: 'center', marginBottom: 20, borderBottom: 2, borderBottomColor: '#FF5E59', paddingBottom: 10 },
  name: { fontSize: 24, fontWeight: 'bold' },
  title: { fontSize: 14, color: '#FF5E59', marginTop: 4 },
  contact: { fontSize: 9, color: '#555', marginTop: 6, flexDirection: 'row', justifyContent: 'center', gap: 10 },
  section: { marginTop: 15 },
  sectionTitle: { fontSize: 12, fontWeight: 'bold', marginBottom: 8, backgroundColor: '#f3f4f6', padding: 4 },
  skillItem: { backgroundColor: '#e5e7eb', padding: 4, borderRadius: 20, marginRight: 8, marginBottom: 4, fontSize: 9 },
  experienceItem: { marginBottom: 12 },
  expTitle: { fontSize: 11, fontWeight: 'bold' },
  expCompany: { fontSize: 9, color: '#4b5563' },
  expDate: { fontSize: 8, color: '#9ca3af' },
  expDesc: { fontSize: 9, marginTop: 4 },
  emptyMessage: { fontSize: 9, color: '#9ca3af', fontStyle: 'italic', marginTop: 4 },
});

export interface CVPDFData {
  fullName: string; title: string; email?: string; phone?: string; location?: string; summary?: string;
  skills: string[];
  experiences: Array<{ id: string; title: string; company: string; startDate: string; endDate: string; description: string }>;
  education: Array<{ id: string; degree: string; institution: string; year: string }>;
  projects: Array<{ id: string; name: string; description: string; link?: string }>;
}

export const CVPDFDocument = ({ data }: { data: CVPDFData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.fullName || 'الاسم الكامل'}</Text>
        <Text style={styles.title}>{data.title || 'المسمى الوظيفي'}</Text>
        <View style={styles.contact}>
          {data.email && <Text>{data.email}</Text>}
          {data.phone && <Text>{data.phone}</Text>}
          {data.location && <Text>{data.location}</Text>}
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الملخص</Text>
        {data.summary ? <Text>{data.summary}</Text> : <Text style={styles.emptyMessage}>لم تتم إضافة ملخص</Text>}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>المهارات</Text>
        {data.skills.length ? (
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {data.skills.map((s, i) => <Text key={i} style={styles.skillItem}>{s}</Text>)}
          </View>
        ) : <Text style={styles.emptyMessage}>لم تتم إضافة مهارات</Text>}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>الخبرات المهنية</Text>
        {data.experiences.length ? data.experiences.map(exp => (
          <View key={exp.id} style={styles.experienceItem}>
            <Text style={styles.expTitle}>{exp.title}</Text>
            <Text style={styles.expCompany}>{exp.company}</Text>
            <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
            <Text style={styles.expDesc}>{exp.description}</Text>
          </View>
        )) : <Text style={styles.emptyMessage}>لم تتم إضافة خبرات</Text>}
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>التعليم</Text>
        {data.education.length ? data.education.map(edu => (
          <View key={edu.id} style={{ marginBottom: 6 }}>
            <Text>{edu.degree} - {edu.institution} ({edu.year})</Text>
          </View>
        )) : <Text style={styles.emptyMessage}>لم تتم إضافة شهادات</Text>}
      </View>
    </Page>
  </Document>
);

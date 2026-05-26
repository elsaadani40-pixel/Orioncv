import React from 'react';
import { Document, Page, Text, View, StyleSheet, Font } from '@react-pdf/renderer';
import type { CVData } from '@/types/cv';

// تسجيل خط عربي (اختياري)
Font.register({
  family: 'Noto Sans Arabic',
  src: 'https://fonts.gstatic.com/ea/notosansarabic/v1/NotoSansArabic-Regular.ttf',
});

const styles = StyleSheet.create({
  page: { padding: 30, fontFamily: 'Noto Sans Arabic' },
  header: { marginBottom: 20, textAlign: 'center', borderBottom: 2, borderBottomColor: '#FF5E59', paddingBottom: 10 },
  name: { fontSize: 24, fontWeight: 'bold' },
  title: { fontSize: 16, color: '#FF5E59', marginTop: 5 },
  contact: { fontSize: 10, color: '#666', marginTop: 5, flexDirection: 'row', justifyContent: 'center', gap: 10 },
  section: { marginTop: 15 },
  sectionTitle: { fontSize: 14, fontWeight: 'bold', marginBottom: 8, backgroundColor: '#f3f4f6', padding: 4 },
  skillItem: { fontSize: 10, backgroundColor: '#e5e7eb', padding: 4, borderRadius: 20, marginRight: 8, marginBottom: 4, display: 'inline-block' },
  experienceItem: { marginBottom: 12 },
  expTitle: { fontSize: 12, fontWeight: 'bold' },
  expCompany: { fontSize: 10, color: '#4b5563' },
  expDate: { fontSize: 9, color: '#9ca3af' },
  expDesc: { fontSize: 9, marginTop: 4, lineHeight: 1.4 },
});

export const CVPDFDocument = ({ data }: { data: CVData }) => (
  <Document>
    <Page size="A4" style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.name}>{data.fullName || 'الاسم الكامل'}</Text>
        <Text style={styles.title}>{data.title}</Text>
        <View style={styles.contact}>
          {data.email && <Text>{data.email}</Text>}
          {data.phone && <Text>{data.phone}</Text>}
          {data.location && <Text>{data.location}</Text>}
        </View>
      </View>

      {data.summary && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الملخص</Text>
          <Text style={{ fontSize: 10 }}>{data.summary}</Text>
        </View>
      )}

      {data.skills.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>المهارات</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
            {data.skills.map((skill, i) => (
              <Text key={i} style={styles.skillItem}>{skill}</Text>
            ))}
          </View>
        </View>
      )}

      {data.experiences.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الخبرات المهنية</Text>
          {data.experiences.map((exp) => (
            <View key={exp.id} style={styles.experienceItem}>
              <Text style={styles.expTitle}>{exp.title}</Text>
              <Text style={styles.expCompany}>{exp.company}</Text>
              <Text style={styles.expDate}>{exp.startDate} - {exp.endDate}</Text>
              <Text style={styles.expDesc}>{exp.description}</Text>
            </View>
          ))}
        </View>
      )}
    </Page>
  </Document>
);

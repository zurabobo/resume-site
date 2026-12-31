import { Document, Font, Page, StyleSheet, Text, View } from "@react-pdf/renderer";
import type { Translations } from "../locales";
import type { useResumeStore } from "../stores/resumeStore";
type ResumeData = ReturnType<typeof useResumeStore.getState>["resumeData"];
type Props = { t: (key: keyof Translations) => string; resumeData: ResumeData };

Font.register({
  family: "DejaVu",
  fonts: [
    { src: "/fonts/DejaVuSans.ttf", fontWeight: "normal" },
    { src: "/fonts/DejaVuSans-Bold.ttf", fontWeight: "bold" },
  ],
});

const styles = StyleSheet.create({
  page: { padding: 28, fontFamily: "DejaVu", fontSize: 8, color: "#253247", backgroundColor: "#ffffff" },
  header: { backgroundColor: "#173b55", padding: 18, marginBottom: 16, borderRadius: 5 },
  name: { color: "#ffffff", fontSize: 20, fontWeight: "bold", marginBottom: 5 },
  role: { color: "#c5e7f2", fontSize: 10 },
  contact: { color: "#e4edf3", fontSize: 7, marginTop: 7 },
  columns: { flexDirection: "row", alignItems: "flex-start" },
  sidebar: { width: "29%", backgroundColor: "#f0f5f8", padding: 12, borderRadius: 4 },
  main: { width: "68%", marginLeft: 16 },
  section: { marginBottom: 12 },
  heading: { fontSize: 9, fontWeight: "bold", color: "#14718a", marginBottom: 6, textTransform: "uppercase" },
  paragraph: { fontSize: 8, lineHeight: 1.5, color: "#35465a" },
  item: { marginBottom: 9 },
  itemTitle: { fontSize: 9, fontWeight: "bold", color: "#20364a" },
  meta: { fontSize: 7, color: "#688094", marginTop: 2, marginBottom: 4 },
  bullet: { fontSize: 7.4, lineHeight: 1.45, marginBottom: 4, color: "#35465a" },
  sideTitle: { fontSize: 8, fontWeight: "bold", color: "#14718a", marginBottom: 5, marginTop: 9 },
  sideText: { fontSize: 7, lineHeight: 1.45, color: "#35465a", marginBottom: 4 },
});

export const CVDocument = ({ t, resumeData }: Props) => {
  const experience = resumeData.experience;
  return (
    <Document title={t(resumeData.name) + " — CV"} author={t(resumeData.name)}>
      <Page size="A4" style={styles.page} wrap>
        <View style={styles.header}>
          <Text style={styles.name}>{t(resumeData.name)}</Text>
          <Text style={styles.role}>{t("expTitle1")}</Text>
          <Text style={styles.contact}>Tbilisi, Georgia  •  zura.bobo@gmail.com  •  +995 511 104 370</Text>
        </View>
        <View style={styles.columns}>
          <View style={styles.sidebar}>
            <Text style={styles.heading}>{t("education")}</Text>
            {resumeData.education.map((item, i) => (
              <View key={i} style={styles.item}>
                <Text style={styles.itemTitle}>{t(item.degreeKey)}</Text>
                <Text style={styles.sideText}>{t(item.institutionKey)}</Text>
                <Text style={styles.meta}>{t(item.datesKey)}</Text>
              </View>
            ))}
            <Text style={styles.sideTitle}>{t("languages")}</Text>
            {resumeData.languages.map((item, i) => (
              <Text key={i} style={styles.sideText}>{t(item.languageKey)} {t(item.levelKey)}</Text>
            ))}
            <Text style={styles.sideTitle}>{t("skills")}</Text>
            {resumeData.skills.map((item, i) => (
              <Text key={i} style={styles.sideText}>• {t(item.nameKey)}</Text>
            ))}
            <Text style={styles.sideTitle}>{t("aboutMe")}</Text>
            {resumeData.aboutMe.map((item, i) => (
              <Text key={i} style={styles.sideText}>{t(item.infoKey)}</Text>
            ))}
          </View>
          <View style={styles.main}>
            <View style={styles.section}>
              <Text style={styles.heading}>{t("professionalSummary")}</Text>
              <Text style={styles.paragraph}>{t(resumeData.summary)}</Text>
            </View>
            <View style={styles.section}>
              <Text style={styles.heading}>{t("experience")}</Text>
              {experience.map((item, i) => (
                <View key={i} style={styles.item}>
                  <Text style={styles.itemTitle}>{t(item.titleKey)}</Text>
                  <Text style={styles.meta}>{t(item.company)}  •  {t(item.datesKey)}</Text>
                  {t(item.descriptionKey).split("\n").map((line, j) => (
                    <Text key={j} style={styles.bullet}>{line}</Text>
                  ))}
                </View>
              ))}
            </View>
          </View>
        </View>
      </Page>
    </Document>
  );
};

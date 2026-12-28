import { StyleSheet } from "@react-pdf/renderer";

// The layout of the PDF resume (resume-pdf.tsx), in points. Text takes the font and the color of
// `page` unless a style sets its own; a link is also underlined by default.
export const styles = StyleSheet.create({
  page: {
    paddingVertical: 32,
    paddingHorizontal: 50,
    backgroundColor: "#ffffff",
    color: "#000000",
    fontFamily: "Geist",
    fontSize: 8.4,
    lineHeight: 1.5,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 124,
    marginBottom: 20,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#b8b8b8",
  },
  markImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
    objectFit: "cover",
  },
  identity: {
    width: 330,
  },
  name: {
    fontSize: 26,
    lineHeight: 1,
    marginBottom: 6,
  },
  role: {
    color: "#1f1f1f",
    fontSize: 9.5,
  },
  summary: {
    marginTop: 8,
    color: "#1f1f1f",
    fontSize: 8.5,
  },
  layout: {
    flexDirection: "row",
    gap: 30,
  },
  sidebar: {
    width: 145,
    gap: 20,
  },
  main: {
    flex: 1,
    gap: 20,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    color: "#4d4d4d",
    fontSize: 7.5,
    textTransform: "uppercase",
    marginBottom: 3,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#b8b8b8",
  },
  metaItem: {
    marginBottom: 11,
  },
  metaLabel: {
    color: "#4d4d4d",
    fontSize: 7,
    textTransform: "uppercase",
  },
  metaValue: {
    color: "#000000",
    fontSize: 8.2,
  },
  skillWrap: {
    gap: 6,
  },
  skill: {
    fontSize: 8,
  },
  languageRow: {
    marginBottom: 10,
  },
  languageTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    color: "#1f1f1f",
  },
  dots: {
    flexDirection: "row",
    gap: 3,
  },
  dot: {
    width: 4.5,
    height: 4.5,
    borderRadius: 2.25,
    backgroundColor: "#b8b8b8",
  },
  filledDot: {
    backgroundColor: "#000000",
  },
  job: {
    marginBottom: 18,
  },
  period: {
    width: 78,
    color: "#4d4d4d",
    fontSize: 7.4,
  },
  itemBody: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 11.2,
    marginBottom: 5,
  },
  // A link is blue by default.
  companyLink: {
    color: "#000000",
  },
  itemPeriod: {
    color: "#4d4d4d",
    fontSize: 7.6,
    marginBottom: 8,
  },
  bullet: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 5,
  },
  bulletText: {
    flex: 1,
    color: "#1f1f1f",
  },
  projects: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  project: {
    width: "48%",
    minHeight: 58,
    padding: 7,
    borderWidth: 1,
    borderColor: "#b8b8b8",
    borderRadius: 5,
  },
  projectTitle: {
    fontSize: 10,
    marginBottom: 5,
  },
  projectDescription: {
    color: "#1f1f1f",
    fontSize: 7.6,
    marginBottom: 5,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  tag: {
    color: "#4d4d4d",
    fontSize: 6.5,
  },
  compactItem: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 11,
  },
  compactTitle: {
    fontSize: 10.5,
    marginBottom: 2,
  },
  compactDetail: {
    color: "#4d4d4d",
    fontSize: 7.5,
  },
});

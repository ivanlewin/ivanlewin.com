import { Document, Font, Link, Page, StyleSheet, Text, View } from "@react-pdf/renderer";

import type { Resume } from "@/lib/resume-data";

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
  page: {
    padding: 34,
    backgroundColor: "#11110f",
    color: "#f5f4ef",
    fontFamily: "Courier",
    fontSize: 8.8,
    lineHeight: 1.45,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 26,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#302f2b",
  },
  mark: {
    width: 42,
    height: 42,
    backgroundColor: "#f5f4ef",
    color: "#11110f",
    fontSize: 20,
    fontWeight: 700,
    textAlign: "center",
    paddingTop: 10,
  },
  identity: {
    width: 330,
  },
  name: {
    fontSize: 34,
    lineHeight: 0.95,
    marginBottom: 8,
    fontFamily: "Helvetica",
  },
  role: {
    color: "#d8d3c7",
    fontSize: 9.5,
  },
  summary: {
    marginTop: 12,
    color: "#d8d3c7",
    fontSize: 9,
  },
  layout: {
    flexDirection: "row",
    gap: 24,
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
    color: "#8c8982",
    fontSize: 7.5,
    textTransform: "uppercase",
    marginBottom: 3,
    paddingBottom: 5,
    borderBottomWidth: 1,
    borderBottomColor: "#302f2b",
  },
  metaItem: {
    marginBottom: 8,
  },
  metaLabel: {
    color: "#8c8982",
    fontSize: 7,
    textTransform: "uppercase",
  },
  metaValue: {
    color: "#f5f4ef",
    fontSize: 8.2,
  },
  skillWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 4,
  },
  skill: {
    paddingTop: 3,
    paddingBottom: 3,
    paddingHorizontal: 5,
    borderWidth: 1,
    borderColor: "#302f2b",
    borderRadius: 7,
    color: "#d8d3c7",
    fontSize: 6.8,
  },
  languageRow: {
    marginBottom: 7,
  },
  languageTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
    color: "#d8d3c7",
  },
  dots: {
    flexDirection: "row",
    gap: 3,
  },
  dot: {
    width: 4.5,
    height: 4.5,
    borderRadius: 2.25,
    backgroundColor: "#302f2b",
  },
  filledDot: {
    backgroundColor: "#80d8ff",
  },
  job: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 14,
  },
  period: {
    width: 78,
    color: "#8c8982",
    fontSize: 7.4,
  },
  itemBody: {
    flex: 1,
  },
  itemTitle: {
    fontFamily: "Helvetica",
    fontSize: 14,
    marginBottom: 2,
  },
  itemCompany: {
    color: "#8c8982",
    fontSize: 7.6,
    marginBottom: 7,
  },
  bullet: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 4,
  },
  dash: {
    color: "#d7ff64",
  },
  bulletText: {
    flex: 1,
    color: "#d8d3c7",
  },
  projects: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  project: {
    width: "48%",
    minHeight: 78,
    padding: 9,
    borderWidth: 1,
    borderColor: "#302f2b",
    borderRadius: 5,
  },
  projectTitle: {
    fontFamily: "Helvetica",
    fontSize: 10,
    marginBottom: 5,
  },
  projectDescription: {
    color: "#d8d3c7",
    fontSize: 7.6,
    marginBottom: 7,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 5,
  },
  tag: {
    color: "#8c8982",
    fontSize: 6.5,
  },
  compactItem: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 9,
  },
  compactTitle: {
    fontFamily: "Helvetica",
    fontSize: 10.5,
    marginBottom: 2,
  },
  compactDetail: {
    color: "#8c8982",
    fontSize: 7.5,
  },
});

export function ResumePdf({ resume }: { resume: Resume }) {
  return (
    <Document
      author={resume.person.name}
      subject={resume.person.role}
      title={`${resume.person.name} - ${resume.localeLabel} Resume`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.mark}>{resume.person.initials}</Text>
          <View style={styles.identity}>
            <Text style={styles.name}>{resume.person.name}</Text>
            <Text style={styles.role}>{resume.person.role}</Text>
            <Text style={styles.summary}>{resume.summary}</Text>
          </View>
        </View>

        <View style={styles.layout}>
          <View style={styles.sidebar}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{resume.sectionLabels.contact}</Text>
              <Meta label={resume.contactLabels.location} value={resume.person.location} />
              <Meta label={resume.contactLabels.email} value={resume.person.email} href={`mailto:${resume.person.email}`} />
              <Meta label={resume.contactLabels.github} value={resume.person.github} href={`https://${resume.person.github}`} />
              <Meta label={resume.contactLabels.linkedin} value={resume.person.linkedin} href={`https://${resume.person.linkedin}`} />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{resume.sectionLabels.stack}</Text>
              <View style={styles.skillWrap}>
                {resume.skills.map((skill) => (
                  <Text style={styles.skill} key={skill}>
                    {skill}
                  </Text>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{resume.sectionLabels.languages}</Text>
              {resume.languages.map((language) => (
                <View style={styles.languageRow} key={language.name}>
                  <View style={styles.languageTop}>
                    <Text>{language.name}</Text>
                    <Text>{language.level}</Text>
                  </View>
                  <View style={styles.dots}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <Text style={index < language.score ? [styles.dot, styles.filledDot] : styles.dot} key={index} />
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.main}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{resume.sectionLabels.experience}</Text>
              {resume.experience.map((job) => (
                <View style={styles.job} key={`${job.company}-${job.role}`} wrap={false}>
                  <Text style={styles.period}>{job.period}</Text>
                  <View style={styles.itemBody}>
                    <Text style={styles.itemTitle}>{job.role}</Text>
                    <Text style={styles.itemCompany}>{job.company}</Text>
                    {job.bullets.map((bullet) => (
                      <View style={styles.bullet} key={bullet}>
                        <Text style={styles.dash}>-</Text>
                        <Text style={styles.bulletText}>{bullet}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>{resume.sectionLabels.projects}</Text>
              <View style={styles.projects}>
                {resume.projects.map((project) => (
                  <View style={styles.project} key={project.name}>
                    <Text style={styles.projectTitle}>{project.name}</Text>
                    <Text style={styles.projectDescription}>{project.description}</Text>
                    <View style={styles.tags}>
                      {project.tags.map((tag) => (
                        <Text style={styles.tag} key={tag}>
                          {tag}
                        </Text>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            </View>

            <Compact title={resume.sectionLabels.education} items={resume.education} />
            <Compact title={resume.sectionLabels.courses} items={resume.courses} />
          </View>
        </View>
      </Page>
    </Document>
  );
}

function Meta({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <View style={styles.metaItem}>
      <Text style={styles.metaLabel}>{label}</Text>
      {href ? (
        <Link src={href} style={styles.metaValue}>
          {value}
        </Link>
      ) : (
        <Text style={styles.metaValue}>{value}</Text>
      )}
    </View>
  );
}

function Compact({
  title,
  items,
}: {
  title: string;
  items: Array<{ period: string; title: string; detail: string }>;
}) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item) => (
        <View style={styles.compactItem} key={`${item.period}-${item.title}`} wrap={false}>
          <Text style={styles.period}>{item.period}</Text>
          <View style={styles.itemBody}>
            <Text style={styles.compactTitle}>{item.title}</Text>
            <Text style={styles.compactDetail}>{item.detail}</Text>
          </View>
        </View>
      ))}
    </View>
  );
}

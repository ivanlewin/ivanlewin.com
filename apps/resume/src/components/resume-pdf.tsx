import {
  Document,
  Font,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from "@react-pdf/renderer";
import path from "node:path";

import type { Resume } from "@/lib/resume-data";

Font.register({
  family: "Geist",
  src: path.join(process.cwd(), "public", "fonts", "Geist-Regular.ttf"),
});

Font.registerHyphenationCallback((word) => [word]);

const styles = StyleSheet.create({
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
    fontFamily: "Geist",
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
    fontFamily: "Geist",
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
    fontFamily: "Geist",
    color: "#4d4d4d",
    fontSize: 7,
    textTransform: "uppercase",
  },
  metaValue: {
    color: "#000000",
    fontSize: 8.2,
    textDecoration: "none",
  },
  metaLink: {
    textDecoration: "underline",
  },
  skillWrap: {
    gap: 6,
  },
  skill: {
    fontFamily: "Geist",
    color: "#000000",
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
    fontFamily: "Geist",
    width: 78,
    color: "#4d4d4d",
    fontSize: 7.4,
  },
  itemBody: {
    flex: 1,
  },
  itemTitle: {
    fontFamily: "Geist",
    fontSize: 11.2,
    marginBottom: 5,
  },
  companyLink: {
    color: "#000000",
    textDecoration: "underline",
  },
  itemPeriod: {
    fontFamily: "Geist",
    color: "#4d4d4d",
    fontSize: 7.6,
    marginBottom: 8,
  },
  bullet: {
    flexDirection: "row",
    gap: 6,
    marginBottom: 5,
  },
  dash: {
    color: "#000000",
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
    fontFamily: "Geist",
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
    fontFamily: "Geist",
    color: "#4d4d4d",
    fontSize: 6.5,
  },
  compactItem: {
    flexDirection: "row",
    gap: 16,
    marginBottom: 11,
  },
  compactTitle: {
    fontFamily: "Geist",
    fontSize: 10.5,
    marginBottom: 2,
  },
  compactDetail: {
    fontFamily: "Geist",
    color: "#4d4d4d",
    fontSize: 7.5,
  },
});

export function ResumePdf({ resume }: { resume: Resume }) {
  return (
    <Document
      author={resume.person.name}
      subject={resume.person.role}
      title={`${resume.person.name} - ${resume.title}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Image
            src="https://nlwvnjztfczoiaelysqb.supabase.co/storage/v1/object/public/dual/shape_Mr00S9js5Dj1jZCLGLsqG.png"
            style={styles.markImage}
          />
          <View style={styles.identity}>
            <Text style={styles.name}>{resume.person.name}</Text>
            <Text style={styles.role}>{resume.person.role}</Text>
            <Text style={styles.summary}>{resume.summary}</Text>
          </View>
        </View>

        <View style={styles.layout}>
          <View style={styles.sidebar}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {resume.sectionLabels.contact}
              </Text>
              <Meta
                label={resume.contactLabels.location}
                value={resume.person.location}
              />
              <Meta
                label={resume.contactLabels.github}
                value={resume.person.github}
                href={`https://${resume.person.github}`}
              />
              <Meta
                label={resume.contactLabels.linkedin}
                value={resume.person.linkedin}
                href={`https://${resume.person.linkedin}`}
              />
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {resume.sectionLabels.stack}
              </Text>
              <View style={styles.skillWrap}>
                {resume.skills.map((skill) => (
                  <Text style={styles.skill} key={skill}>
                    {skill}
                  </Text>
                ))}
              </View>
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {resume.sectionLabels.languages}
              </Text>
              {resume.languages.map((language) => (
                <View style={styles.languageRow} key={language.name}>
                  <View style={styles.languageTop}>
                    <Text>{language.name}</Text>
                    <Text>{language.level}</Text>
                  </View>
                  <View style={styles.dots}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <Text
                        style={
                          index < language.score
                            ? [styles.dot, styles.filledDot]
                            : styles.dot
                        }
                        key={index}
                      />
                    ))}
                  </View>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.main}>
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {resume.sectionLabels.experience}
              </Text>
              {resume.experience.map((job) => (
                <View
                  style={styles.job}
                  key={`${job.company}-${job.role}`}
                  wrap={false}
                >
                  <Text style={styles.itemTitle}>
                    {job.role},{" "}
                    <Link src={job.companyUrl} style={styles.companyLink}>
                      {job.company}
                    </Link>
                  </Text>
                  <Text style={styles.itemPeriod}>{job.period}</Text>
                  {job.bullets.map((bullet) => (
                    <View style={styles.bullet} key={bullet}>
                      <Text style={styles.dash}>-</Text>
                      <Text style={styles.bulletText}>{bullet}</Text>
                    </View>
                  ))}
                </View>
              ))}
            </View>

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>
                {resume.sectionLabels.projects}
              </Text>
              <View style={styles.projects}>
                {resume.projects.map((project) => (
                  <View style={styles.project} key={project.name}>
                    <Text style={styles.projectTitle}>{project.name}</Text>
                    <Text style={styles.projectDescription}>
                      {project.description}
                    </Text>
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

            <Compact
              title={resume.sectionLabels.education}
              items={resume.education}
            />
            <Compact
              title={resume.sectionLabels.courses}
              items={resume.courses}
            />
          </View>
        </View>
      </Page>
    </Document>
  );
}

function Meta({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <View style={styles.metaItem}>
      <Text style={styles.metaLabel}>{label}</Text>
      {href ? (
        <Link src={href} style={[styles.metaValue, styles.metaLink]}>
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
  if (items.length === 0) {
    return null;
  }

  return (
    <View style={styles.section}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {items.map((item) => (
        <View
          style={styles.compactItem}
          key={`${item.period}-${item.title}`}
          wrap={false}
        >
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

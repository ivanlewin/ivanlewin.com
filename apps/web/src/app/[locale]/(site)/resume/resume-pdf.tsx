import { Document, Font, Image, Link, Page, Text, View } from "@react-pdf/renderer";
import path from "node:path";

import type { Resume } from "./resume-data";
import { styles } from "./resume-pdf-styles";

// The font and the portrait are read from disk on the server. They are not in public/:
// next.config.ts traces them into this route's function (outputFileTracingIncludes).
const ASSETS = path.join(process.cwd(), "assets", "resume");

Font.register({ family: "Geist", src: path.join(ASSETS, "Geist-Regular.ttf") });

// 336 px: six times its 56 pt size, sharp in print. A bigger image only makes the file larger.
const PORTRAIT = path.join(ASSETS, "portrait.jpg");

Font.registerHyphenationCallback((word) => [word]);

export function ResumePdf({ resume }: { resume: Resume }) {
  return (
    <Document
      author={resume.person.name}
      subject={resume.person.role}
      title={`${resume.person.name} - ${resume.title}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Image src={PORTRAIT} style={styles.markImage} />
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
                      <Text
                        style={index < language.score ? [styles.dot, styles.filledDot] : styles.dot}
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
              <Text style={styles.sectionTitle}>{resume.sectionLabels.experience}</Text>
              {resume.experience.map((job) => (
                <View style={styles.job} key={`${job.company}-${job.role}`} wrap={false}>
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

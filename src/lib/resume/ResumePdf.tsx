import path from "node:path";
import { Document, Font, Link, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import type { TailoredResume } from "./tailor";

// The PDF's built-in Helvetica has no rupee sign or arrows, so "₹" printed as
// "¹" and "→" as an apostrophe. Inter covers both. The files are
// traced into the serverless bundle by outputFileTracingIncludes in
// next.config.ts.
const FONT_DIR = path.join(process.cwd(), "src/lib/resume/fonts");
Font.register({
  family: "Inter",
  fonts: [
    { src: path.join(FONT_DIR, "Inter-Regular.ttf"), fontWeight: 400 },
    { src: path.join(FONT_DIR, "Inter-Bold.ttf"), fontWeight: 700 },
  ],
});
// Keep words whole: a hyphenated "engineer-ing" is a missed keyword in an ATS.
Font.registerHyphenationCallback((word) => [word]);

// lineHeight is resolved against the font size set in the *same* style (18 if
// there is none), so every style that sets lineHeight must also set fontSize.
const BODY = 9;

const styles = StyleSheet.create({
  page: {
    paddingVertical: 28,
    paddingHorizontal: 36,
    fontSize: BODY,
    fontFamily: "Inter",
    color: "#1e293b",
  },
  header: { marginBottom: 8, textAlign: "center" },
  name: { fontSize: 18, fontWeight: 700, marginBottom: 3 },
  contact: { fontSize: 8.5, lineHeight: 1.4, color: "#475569" },
  link: { color: "#475569", textDecoration: "none" },
  section: { marginBottom: 5 },
  sectionTitle: {
    fontSize: 10,
    fontWeight: 700,
    marginBottom: 3,
    textTransform: "uppercase",
    borderBottomWidth: 1,
    borderBottomColor: "#cbd5e1",
    paddingBottom: 2,
  },
  body: { fontSize: BODY, lineHeight: 1.3 },
  item: { marginBottom: 4 },
  itemHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 2,
  },
  itemTitle: { flex: 1, fontSize: 9.5, fontWeight: 700, paddingRight: 8 },
  dates: { fontSize: 8.5, color: "#64748b" },
  bullet: { flexDirection: "row", marginBottom: 1.5, paddingLeft: 6 },
  bulletDot: { width: 9, fontSize: BODY, lineHeight: 1.3 },
  bulletText: { flex: 1, fontSize: BODY, lineHeight: 1.3 },
});

function Bullet({ children }: { children: string }) {
  return (
    <View style={styles.bullet} wrap={false}>
      <Text style={styles.bulletDot}>•</Text>
      <Text style={styles.bulletText}>{children}</Text>
    </View>
  );
}

function SectionTitle({ children }: { children: string }) {
  return (
    <Text style={styles.sectionTitle} minPresenceAhead={40}>
      {children}
    </Text>
  );
}

/** A dated entry. Its heading stays with its first bullet, and the rest may flow to the next page. */
function Entry({ title, dates, bullets }: { title: string; dates?: string; bullets: string[] }) {
  const [first, ...rest] = bullets;
  return (
    <View style={styles.item}>
      <View wrap={false}>
        <View style={styles.itemHeader}>
          <Text style={styles.itemTitle}>{title}</Text>
          {dates ? <Text style={styles.dates}>{dates}</Text> : null}
        </View>
        {first ? <Bullet>{first}</Bullet> : null}
      </View>
      {rest.map((bullet, i) => (
        <Bullet key={i}>{bullet}</Bullet>
      ))}
    </View>
  );
}

/** Turns "linkedin.com/in/x" or a full web address into a safe https link, or null. */
function toHref(link: string): string | null {
  const value = link.trim();
  if (/^https?:\/\/\S+$/i.test(value)) return value;
  if (/^[a-z0-9-]+(\.[a-z0-9-]+)+(\/\S*)?$/i.test(value)) return `https://${value}`;
  return null;
}

export function ResumePdf({ resume }: { resume: TailoredResume }) {
  const links = (resume.links ?? []).filter((link) => link.trim());
  return (
    <Document title={`${resume.name} - Resume`} author={resume.name}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>{resume.name}</Text>
          <Text style={styles.contact}>
            {[resume.phone, resume.email, resume.location].filter(Boolean).join("  |  ")}
          </Text>
          {links.length > 0 && (
            <Text style={styles.contact}>
              {links.map((link, i) => {
                const href = toHref(link);
                const label = link.trim().replace(/^https?:\/\/(www\.)?/i, "").replace(/\/$/, "");
                return (
                  <Text key={i}>
                    {i > 0 ? "  |  " : ""}
                    {href ? (
                      <Link src={href} style={styles.link}>
                        {label}
                      </Link>
                    ) : (
                      label
                    )}
                  </Text>
                );
              })}
            </Text>
          )}
        </View>

        {resume.summary ? (
          <View style={styles.section}>
            <SectionTitle>Summary</SectionTitle>
            <Text style={styles.body}>{resume.summary}</Text>
          </View>
        ) : null}

        {resume.skills?.length > 0 && (
          <View style={styles.section}>
            <SectionTitle>Skills</SectionTitle>
            <Text style={styles.body}>{resume.skills.join(", ")}</Text>
          </View>
        )}

        <View style={styles.section}>
          <SectionTitle>Experience</SectionTitle>
          {resume.experience.map((exp, i) => (
            <Entry
              key={i}
              title={`${exp.role} — ${exp.company}`}
              dates={exp.dates}
              bullets={exp.bullets}
            />
          ))}
        </View>

        {resume.projects && resume.projects.length > 0 && (
          <View style={styles.section}>
            <SectionTitle>Projects</SectionTitle>
            {resume.projects.map((project, i) => (
              <Entry
                key={i}
                title={project.name}
                dates={project.dates}
                bullets={project.bullets}
              />
            ))}
          </View>
        )}

        {resume.education?.length > 0 && (
          <View style={styles.section}>
            <SectionTitle>Education</SectionTitle>
            {resume.education.map((edu, i) => (
              <View key={i} style={styles.itemHeader} wrap={false}>
                <Text style={[styles.body, { flex: 1, paddingRight: 8 }]}>
                  {[edu.degree, edu.school, edu.grade].filter(Boolean).join(", ")}
                </Text>
                <Text style={styles.dates}>{edu.dates}</Text>
              </View>
            ))}
          </View>
        )}

        {resume.certifications && resume.certifications.length > 0 && (
          <View style={styles.section}>
            <SectionTitle>Certifications</SectionTitle>
            <Text style={styles.body}>{resume.certifications.join(", ")}</Text>
          </View>
        )}

        {resume.awards && resume.awards.length > 0 && (
          <View style={styles.section}>
            <SectionTitle>Awards</SectionTitle>
            {resume.awards.map((award, i) => (
              <Bullet key={i}>{award}</Bullet>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}

import {
  Document,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import type { ReactNode } from 'react';

import type { Contacts } from '../domain/contacts';
import {
  formatMonth,
  formatPeriod,
  pdfEmployments,
  type Cv,
} from '../domain/cv';
import type { Lang } from '../domain/localized';

const INK = '#1a1a1a';
const SOFT = '#5a554c';
const ACCENT = '#1f3a8a';
const TERRA = '#a84a2f';
const RULE = '#d9d0bc';

const styles = StyleSheet.create({
  page: {
    paddingTop: 34,
    paddingBottom: 38,
    paddingHorizontal: 44,
    fontFamily: 'Fraunces',
    fontSize: 9,
    lineHeight: 1.4,
    color: INK,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 14,
    borderBottom: `1 solid ${RULE}`,
  },
  name: { fontSize: 25, lineHeight: 1.15 },
  headline: {
    fontFamily: 'Instrument Serif',
    fontStyle: 'italic',
    fontSize: 13,
    color: ACCENT,
    marginTop: 4,
  },
  contacts: { alignItems: 'flex-end' },
  link: { color: ACCENT, textDecoration: 'none' },
  heading: { fontSize: 14, color: TERRA, marginTop: 11, marginBottom: 5 },
  profile: { marginTop: 13 },
  paragraph: { marginBottom: 4 },
  skill: { flexDirection: 'row', marginBottom: 2 },
  skillLabel: { width: 130, fontWeight: 600 },
  skillItems: { flex: 1 },
  role: { marginBottom: 8 },
  roleHead: { flexDirection: 'row', justifyContent: 'space-between' },
  roleTitle: { fontSize: 11, fontWeight: 600 },
  company: { color: ACCENT },
  soft: { color: SOFT },
  tech: { color: SOFT, fontSize: 8, marginTop: 1 },
  pageNumber: {
    position: 'absolute',
    bottom: 18,
    right: 44,
    fontSize: 8,
    color: SOFT,
  },
});

const LABELS = {
  it: {
    skills: 'Competenze',
    experience: 'Esperienza',
    education: 'Istruzione',
    hobbies: 'Interessi',
  },
  en: {
    skills: 'Skills',
    experience: 'Experience',
    education: 'Education',
    hobbies: 'Interests',
  },
} as const;

interface Props {
  cv: Cv;
  lang: Lang;
  contacts: Contacts;
}

export function CvDocument({ cv, lang, contacts }: Props) {
  const labels = LABELS[lang];
  return (
    <Document title={`CV ${cv.name}`} author={cv.name} language={lang}>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <View>
            <Text style={styles.name}>{cv.name}</Text>
            <Text style={styles.headline}>{cv.headline}</Text>
          </View>
          <View style={styles.contacts}>
            {contacts.email && (
              <ContactLink href={`mailto:${contacts.email}`}>
                {contacts.email}
              </ContactLink>
            )}
            {contacts.phone && (
              <ContactLink
                href={`tel:${contacts.phone.replace(/[^+\d]/g, '')}`}
              >
                {contacts.phone}
              </ContactLink>
            )}
            {cv.links.map((link) => (
              <ContactLink href={link.url} key={link.url}>
                {link.label}
              </ContactLink>
            ))}
          </View>
        </View>

        <View style={styles.profile}>
          {cv.profile.map((paragraph) => (
            <Text style={styles.paragraph} key={paragraph.it}>
              {paragraph[lang]}
            </Text>
          ))}
        </View>

        <Heading>{labels.skills}</Heading>
        {cv.skills.map((skill) => (
          <View style={styles.skill} key={skill.label.it}>
            <Text style={styles.skillLabel}>{skill.label[lang]}</Text>
            <Text style={styles.skillItems}>{skill.items[lang]}</Text>
          </View>
        ))}

        <Heading>{labels.experience}</Heading>
        {pdfEmployments(cv).flatMap((employment) =>
          employment.roles.map((role) => (
            <View
              style={styles.role}
              key={employment.company.it + role.from}
              wrap={false}
            >
              <View style={styles.roleHead}>
                <Text style={styles.roleTitle}>{role.title[lang]}</Text>
                <Text style={styles.soft}>{formatPeriod(role, lang)}</Text>
              </View>
              <Text style={styles.company}>
                {employment.company[lang]}, {employment.location[lang]}
              </Text>
              <Text>{role.description[lang]}</Text>
              <Text style={styles.tech}>{role.tech.join(' · ')}</Text>
            </View>
          )),
        )}

        <Heading>{labels.education}</Heading>
        {cv.education.map((item) => (
          <View key={item.date} wrap={false}>
            <View style={styles.roleHead}>
              <Text style={styles.roleTitle}>{item.title[lang]}</Text>
              <Text style={styles.soft}>{formatMonth(item.date, lang)}</Text>
            </View>
            <Text style={styles.company}>
              {item.institution}, {item.location[lang]}
            </Text>
            {item.detail && <Text>{item.detail[lang]}</Text>}
          </View>
        ))}

        <Heading>{labels.hobbies}</Heading>
        <Text>{cv.hobbies[lang]}</Text>

        <Text
          style={styles.pageNumber}
          render={({ pageNumber, totalPages }) =>
            `${pageNumber} / ${totalPages}`
          }
          fixed
        />
      </Page>
    </Document>
  );
}

const Heading = ({ children }: { children: string }) => (
  <Text style={styles.heading} minPresenceAhead={60}>
    {children}
  </Text>
);

const ContactLink = ({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) => (
  <Link src={href} style={styles.link}>
    {children}
  </Link>
);

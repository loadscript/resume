import React from 'react';
import Typography from '@mui/material/Typography';
import { prototypeComponent, styledComponent } from '@presource/react';
import {
    ResumeAward,
    ResumeEducation,
    ResumeExperience,
    ResumeJaneDoeSoftwareEngineer,
    ResumeLanguage,
    ResumeReference,
    ResumeSkill,
    StandardResumeProfile
} from '../profile/standard';

export type CompactMonoResumeProps = {
    profile: StandardResumeProfile;
};

const INK = '#111827';
const MUTED = '#4b5563';
const RULE = '#9ca3af';
const MONO_FONT = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const SANS_FONT = 'Arial, Helvetica, sans-serif';

const SKILL_LEVEL_LABELS: Record<number, string> = {
    1: 'Beginner',
    2: 'Intermediate',
    3: 'Proficient',
    4: 'Advanced',
    5: 'Expert'
};

const LANGUAGE_LEVEL_LABELS: Record<number, string> = {
    1: 'Basic',
    2: 'Intermediate',
    3: 'Fluent',
    4: 'Advanced',
    5: 'Native'
};

// Dense A4 sheet with exact color output for consistent monochrome printing.
const ResumeSheet = styledComponent('div', {
    width: '210mm',
    minHeight: '297mm',
    boxSizing: 'border-box',
    padding: '12mm 14mm',
    backgroundColor: '#ffffff',
    color: INK,
    fontFamily: SANS_FONT,
    printColorAdjust: 'exact',
    overflowWrap: 'anywhere'
});

// Compact header uses a strong rule and small monospace contact metadata.
const Header = styledComponent('header', {
    paddingBottom: 8,
    marginBottom: 10,
    borderBottom: `2px solid ${INK}`
});

const ResumeBody = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column'
});

const Section = styledComponent('section', {
    marginBottom: 10
});

const SectionHeadingWrap = styledComponent('div', {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    marginBottom: 6
});

const SectionRule = styledComponent('div', {
    flex: 1,
    height: 1,
    backgroundColor: RULE
});

// A fixed date column keeps experience and education dense without sacrificing ATS order.
const EntryGrid = styledComponent('div', {
    display: 'grid',
    gridTemplateColumns: '36mm minmax(0, 1fr)',
    columnGap: 10,
    marginBottom: 8,
    breakInside: 'avoid'
});

const DateColumn = styledComponent('div', {
    color: MUTED,
    fontFamily: MONO_FONT,
    fontSize: '6.8pt',
    lineHeight: 1.35
});

const EntryContent = styledComponent('div', {
    minWidth: 0
});

const EntryMeta = styledComponent('div', {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'baseline'
});

const BulletList = styledComponent('ul', {
    margin: '2px 0 0',
    paddingLeft: 14,
    listStyleType: 'disc'
});

const SkillsGrid = styledComponent('div', {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    columnGap: 14,
    rowGap: 3
});

const SkillItem = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 8,
    paddingBottom: 2,
    borderBottom: `1px dotted ${RULE}`
});

const LanguageGrid = styledComponent('div', {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    columnGap: 14,
    rowGap: 3
});

const AwardEntry = styledComponent('div', {
    marginBottom: 7,
    breakInside: 'avoid'
});

const ReferenceGrid = styledComponent('div', {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
    columnGap: 14,
    rowGap: 8
});

const ReferenceItem = styledComponent('div', {
    breakInside: 'avoid'
});

// Uppercase monospace labels and rules create the compact terminal-inspired hierarchy.
const SectionHeading = ({ title }: { title: string }) => (
    <SectionHeadingWrap>
        <Typography
            component="h2"
            sx={{
                margin: 0,
                color: INK,
                fontFamily: MONO_FONT,
                fontSize: '7pt',
                fontWeight: 700,
                letterSpacing: 1.4,
                textTransform: 'uppercase',
                whiteSpace: 'nowrap'
            }}
        >
            {title}
        </Typography>
        <SectionRule />
    </SectionHeadingWrap>
);

// Dates occupy their own monospace column while all role content remains in reading order.
const ExperienceEntry = ({ exp }: { exp: ResumeExperience }) => (
    <EntryGrid>
        <DateColumn>
            <Typography component="span" sx={{ fontFamily: MONO_FONT, fontSize: '6.8pt', lineHeight: 1.35 }}>
                {exp.startDate} – {exp.endDate ?? 'Present'}
            </Typography>
        </DateColumn>
        <EntryContent>
            <Typography component="h3" sx={{ margin: 0, color: INK, fontSize: '8pt', fontWeight: 700 }}>
                {exp.title}
            </Typography>
            <EntryMeta>
                <Typography component="span" sx={{ color: INK, fontSize: '7.4pt', fontWeight: 600 }}>
                    {exp.company}
                </Typography>
                {exp.location && (
                    <Typography component="span" sx={{ color: MUTED, fontSize: '6.8pt' }}>
                        {` · ${exp.location}`}
                    </Typography>
                )}
            </EntryMeta>
            {exp.description && (
                <Typography sx={{ marginTop: 2, color: '#374151', fontSize: '7pt', lineHeight: 1.4 }}>
                    {exp.description}
                </Typography>
            )}
            {exp.bullets && exp.bullets.length > 0 && (
                <BulletList>
                    {exp.bullets.map((bullet, index) => (
                        <Typography
                            component="li"
                            key={index}
                            sx={{ color: '#374151', fontSize: '7pt', lineHeight: 1.35, paddingLeft: 1 }}
                        >
                            {bullet}
                        </Typography>
                    ))}
                </BulletList>
            )}
        </EntryContent>
    </EntryGrid>
);

// Education uses the same grid so dates align across both entry types.
const EducationEntry = ({ edu }: { edu: ResumeEducation }) => (
    <EntryGrid>
        <DateColumn>
            <Typography component="span" sx={{ fontFamily: MONO_FONT, fontSize: '6.8pt' }}>
                {edu.graduationDate ?? ''}
            </Typography>
        </DateColumn>
        <EntryContent>
            <Typography component="h3" sx={{ margin: 0, color: INK, fontSize: '8pt', fontWeight: 700 }}>
                {edu.degree}
            </Typography>
            <EntryMeta>
                <Typography component="span" sx={{ color: INK, fontSize: '7.4pt', fontWeight: 600 }}>
                    {edu.institution}
                </Typography>
                {edu.location && (
                    <Typography component="span" sx={{ color: MUTED, fontSize: '6.8pt' }}>
                        {` · ${edu.location}`}
                    </Typography>
                )}
            </EntryMeta>
            {edu.description && (
                <Typography sx={{ marginTop: 2, color: '#374151', fontSize: '7pt', lineHeight: 1.4 }}>
                    {edu.description}
                </Typography>
            )}
        </EntryContent>
    </EntryGrid>
);

// Two-column skill cells keep labels and optional levels on one compact row.
const SkillItemView = ({ skill }: { skill: ResumeSkill }) => (
    <SkillItem>
        <Typography
            component="span"
            sx={{ color: INK, fontFamily: MONO_FONT, fontSize: '6.8pt', fontWeight: 600 }}
        >
            {skill.label}
        </Typography>
        {skill.level !== undefined && (
            <Typography component="span" sx={{ color: MUTED, fontFamily: MONO_FONT, fontSize: '6.2pt' }}>
                {SKILL_LEVEL_LABELS[skill.level] ?? `L${skill.level}`}
            </Typography>
        )}
    </SkillItem>
);

const LanguageItem = ({ lang }: { lang: ResumeLanguage }) => (
    <SkillItem>
        <Typography component="span" sx={{ color: INK, fontSize: '7pt', fontWeight: 600 }}>
            {lang.language}
        </Typography>
        {lang.level !== undefined && (
            <Typography component="span" sx={{ color: MUTED, fontFamily: MONO_FONT, fontSize: '6.2pt' }}>
                {LANGUAGE_LEVEL_LABELS[lang.level] ?? `L${lang.level}`}
            </Typography>
        )}
    </SkillItem>
);

// Award metadata stays monospace while the title and description remain readable sans text.
const AwardItem = ({ award }: { award: ResumeAward }) => (
    <AwardEntry>
        <Typography component="h3" sx={{ margin: 0, color: INK, fontSize: '7.6pt', fontWeight: 700 }}>
            {award.title}
        </Typography>
        {(award.issuer || award.date) && (
            <Typography sx={{ marginTop: 2, color: MUTED, fontFamily: MONO_FONT, fontSize: '6.5pt' }}>
                {[award.issuer, award.date].filter(Boolean).join(' · ')}
            </Typography>
        )}
        {award.description && (
            <Typography sx={{ marginTop: 2, color: '#374151', fontSize: '7pt', lineHeight: 1.4 }}>
                {award.description}
            </Typography>
        )}
    </AwardEntry>
);

const ReferenceItemView = ({ reference }: { reference: ResumeReference }) => (
    <ReferenceItem>
        <Typography component="h3" sx={{ margin: 0, color: INK, fontSize: '7.4pt', fontWeight: 700 }}>
            {reference.name}
        </Typography>
        {(reference.title || reference.company) && (
            <Typography sx={{ color: MUTED, fontSize: '6.8pt', marginTop: 2 }}>
                {[reference.title, reference.company].filter(Boolean).join(' · ')}
            </Typography>
        )}
        {reference.email && (
            <Typography sx={{ color: MUTED, fontFamily: MONO_FONT, fontSize: '6.3pt' }}>
                {reference.email}
            </Typography>
        )}
        {reference.phone && (
            <Typography sx={{ color: MUTED, fontFamily: MONO_FONT, fontSize: '6.3pt' }}>
                {reference.phone}
            </Typography>
        )}
    </ReferenceItem>
);

export const CompactMonoResume = React.memo((props: CompactMonoResumeProps) => {
    const {
        name,
        position,
        phone,
        email,
        website,
        address,
        summary,
        experience = [],
        education = [],
        awards = [],
        skills = [],
        languages = [],
        references = []
    } = props.profile;

    // Filtering first prevents leading or doubled separators on sparse contact data.
    const contactDetails = [phone, email, website, address].filter(Boolean).join(' · ');
    // Empty and available-only references both resolve to the fallback message.
    const namedReferences = references.filter((reference) => reference.name && !reference.available);

    return (
        <ResumeSheet>
            {/* Monochrome identity header with a compact, separator-safe contact row. */}
            <Header>
                <Typography
                    component="h1"
                    sx={{
                        margin: 0,
                        color: INK,
                        fontFamily: SANS_FONT,
                        fontSize: '20pt',
                        fontWeight: 800,
                        lineHeight: 1.05,
                        letterSpacing: -0.3
                    }}
                >
                    {name}
                </Typography>
                {position && (
                    <Typography
                        sx={{
                            marginTop: 3,
                            color: INK,
                            fontFamily: MONO_FONT,
                            fontSize: '7.5pt',
                            fontWeight: 600,
                            letterSpacing: 0.8,
                            textTransform: 'uppercase'
                        }}
                    >
                        {position}
                    </Typography>
                )}
                {contactDetails && (
                    <Typography
                        sx={{
                            marginTop: 6,
                            color: MUTED,
                            fontFamily: MONO_FONT,
                            fontSize: '6.5pt',
                            lineHeight: 1.4
                        }}
                    >
                        {contactDetails}
                    </Typography>
                )}
            </Header>

            <ResumeBody>
                {summary && (
                    <Section>
                        <SectionHeading title="Summary" />
                        <Typography sx={{ color: '#374151', fontSize: '7.2pt', lineHeight: 1.45 }}>
                            {summary}
                        </Typography>
                    </Section>
                )}

                {experience.length > 0 && (
                    <Section>
                        <SectionHeading title="Experience" />
                        {experience.map((exp, index) => (
                            <ExperienceEntry key={index} exp={exp} />
                        ))}
                    </Section>
                )}

                {education.length > 0 && (
                    <Section>
                        <SectionHeading title="Education" />
                        {education.map((edu, index) => (
                            <EducationEntry key={index} edu={edu} />
                        ))}
                    </Section>
                )}

                {skills.length > 0 && (
                    <Section>
                        <SectionHeading title="Skills" />
                        <SkillsGrid>
                            {skills.map((skill, index) => (
                                <SkillItemView key={index} skill={skill} />
                            ))}
                        </SkillsGrid>
                    </Section>
                )}

                {languages.length > 0 && (
                    <Section>
                        <SectionHeading title="Languages" />
                        <LanguageGrid>
                            {languages.map((lang, index) => (
                                <LanguageItem key={index} lang={lang} />
                            ))}
                        </LanguageGrid>
                    </Section>
                )}

                {awards.length > 0 && (
                    <Section>
                        <SectionHeading title="Awards" />
                        {awards.map((award, index) => (
                            <AwardItem key={index} award={award} />
                        ))}
                    </Section>
                )}

                {/* References retain a single-column fallback inside the compact reference grid. */}
                <Section>
                    <SectionHeading title="References" />
                    {namedReferences.length > 0 ? (
                        <ReferenceGrid>
                            {namedReferences.map((reference, index) => (
                                <ReferenceItemView key={index} reference={reference} />
                            ))}
                        </ReferenceGrid>
                    ) : (
                        <Typography sx={{ color: MUTED, fontFamily: MONO_FONT, fontSize: '6.8pt', fontStyle: 'italic' }}>
                            Available upon request.
                        </Typography>
                    )}
                </Section>
            </ResumeBody>
        </ResumeSheet>
    );
});

// Storybook and dashboard factories use the shared Jane Doe profile like existing designs.
export const compactMonoResume = prototypeComponent(CompactMonoResume, {
    profile: ResumeJaneDoeSoftwareEngineer
});

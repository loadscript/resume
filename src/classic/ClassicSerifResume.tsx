import React from 'react';
import Typography from '@mui/material/Typography';
import { prototypeComponent, styledComponent } from '@presource/react';
import {
    ResumeAward,
    ResumeEducation,
    ResumeExperience,
    ResumeHobby,
    ResumeJaneDoeSoftwareEngineer,
    ResumeLanguage,
    ResumeReference,
    ResumeSkill,
    StandardResumeProfile
} from '../profile/standard';

export type ClassicSerifResumeProps = {
    profile: StandardResumeProfile;
};

const INK = '#1e3a5f';
const INK_DARK = '#162b45';
const MUTED = '#475569';
const RULE = '#cbd5e1';
const SERIF_FONT = 'Georgia, "Times New Roman", Times, serif';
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

// A4 sheet keeps the classic template printable and preserves its navy accents.
const ResumeSheet = styledComponent('div', {
    width: '210mm',
    minHeight: '297mm',
    boxSizing: 'border-box',
    padding: '16mm 18mm',
    backgroundColor: '#ffffff',
    color: '#111827',
    fontFamily: SANS_FONT,
    printColorAdjust: 'exact',
    overflowWrap: 'anywhere'
});

// Centered header provides a traditional, ATS-readable identity block.
const Header = styledComponent('header', {
    textAlign: 'center',
    paddingBottom: 14,
    marginBottom: 18,
    borderBottom: `2px solid ${INK}`
});

const ResumeBody = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column'
});

// Every optional section uses the same spacing without creating empty placeholders.
const Section = styledComponent('section', {
    marginBottom: 16,
    breakInside: 'avoid'
});

const SectionHeadingWrap = styledComponent('div', {
    marginBottom: 8,
    paddingBottom: 4,
    borderBottom: `1px solid ${RULE}`
});

const Entry = styledComponent('div', {
    marginBottom: 12,
    breakInside: 'avoid'
});

const EntryHeader = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    columnGap: 12
});

const EntryMeta = styledComponent('div', {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'baseline'
});

const BulletList = styledComponent('ul', {
    margin: '4px 0 0',
    paddingLeft: 18,
    listStyleType: 'disc'
});

const SkillRow = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: 12,
    padding: '3px 0',
    borderBottom: `1px dotted ${RULE}`
});

const HobbyList = styledComponent('div', {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px 18px'
});

const HobbyItem = styledComponent('div', {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: INK
});

const ReferenceEntryWrap = styledComponent('div', {
    marginBottom: 10,
    breakInside: 'avoid'
});

// Serif section headings remain semantic h2 elements for assistive technology and ATS parsing.
const SectionHeading = ({ title }: { title: string }) => (
    <SectionHeadingWrap>
        <Typography
            component="h2"
            sx={{
                margin: 0,
                color: INK,
                fontFamily: SERIF_FONT,
                fontSize: '0.82rem',
                fontWeight: 700,
                letterSpacing: 1.2,
                textTransform: 'uppercase'
            }}
        >
            {title}
        </Typography>
    </SectionHeadingWrap>
);

// Experience keeps the role/company/location together and right-aligns the date range.
const ExperienceEntry = ({ exp }: { exp: ResumeExperience }) => (
    <Entry>
        <EntryHeader>
            <Typography component="h3" sx={{ margin: 0, color: INK_DARK, fontSize: '0.9rem', fontWeight: 700 }}>
                {exp.title}
            </Typography>
            <Typography component="span" sx={{ color: MUTED, fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
                {exp.startDate} – {exp.endDate ?? 'Present'}
            </Typography>
        </EntryHeader>
        <EntryMeta>
            <Typography component="span" sx={{ color: INK, fontSize: '0.78rem', fontWeight: 600 }}>
                {exp.company}
            </Typography>
            {exp.location && (
                <Typography component="span" sx={{ color: MUTED, fontSize: '0.74rem' }}>
                    {` · ${exp.location}`}
                </Typography>
            )}
        </EntryMeta>
        {exp.description && (
            <Typography sx={{ marginTop: 4, color: '#374151', fontSize: '0.76rem', lineHeight: 1.55 }}>
                {exp.description}
            </Typography>
        )}
        {exp.bullets && exp.bullets.length > 0 && (
            <BulletList>
                {exp.bullets.map((bullet, index) => (
                    <Typography
                        component="li"
                        key={index}
                        sx={{ color: '#374151', fontSize: '0.76rem', lineHeight: 1.5, paddingLeft: 2 }}
                    >
                        {bullet}
                    </Typography>
                ))}
            </BulletList>
        )}
    </Entry>
);

// Education follows the same title/date hierarchy as experience for consistent scanning.
const EducationEntry = ({ edu }: { edu: ResumeEducation }) => (
    <Entry>
        <EntryHeader>
            <Typography component="h3" sx={{ margin: 0, color: INK_DARK, fontSize: '0.88rem', fontWeight: 700 }}>
                {edu.degree}
            </Typography>
            {edu.graduationDate && (
                <Typography component="span" sx={{ color: MUTED, fontSize: '0.72rem', whiteSpace: 'nowrap' }}>
                    {edu.graduationDate}
                </Typography>
            )}
        </EntryHeader>
        <EntryMeta>
            <Typography component="span" sx={{ color: INK, fontSize: '0.78rem', fontWeight: 600 }}>
                {edu.institution}
            </Typography>
            {edu.location && (
                <Typography component="span" sx={{ color: MUTED, fontSize: '0.74rem' }}>
                    {` · ${edu.location}`}
                </Typography>
            )}
        </EntryMeta>
        {edu.description && (
            <Typography sx={{ marginTop: 4, color: '#374151', fontSize: '0.76rem', lineHeight: 1.5 }}>
                {edu.description}
            </Typography>
        )}
    </Entry>
);

// Skill text labels remain available to ATS parsers even when level data is absent.
const SkillRowView = ({ skill }: { skill: ResumeSkill }) => (
    <SkillRow>
        <Typography component="span" sx={{ color: '#1f2937', fontSize: '0.76rem', fontWeight: 600 }}>
            {skill.label}
        </Typography>
        {skill.level !== undefined && (
            <Typography component="span" sx={{ color: MUTED, fontSize: '0.68rem', whiteSpace: 'nowrap' }}>
                {SKILL_LEVEL_LABELS[skill.level] ?? `Level ${skill.level}`}
            </Typography>
        )}
    </SkillRow>
);

const LanguageRow = ({ lang }: { lang: ResumeLanguage }) => (
    <SkillRow>
        <Typography component="span" sx={{ color: '#1f2937', fontSize: '0.76rem', fontWeight: 600 }}>
            {lang.language}
        </Typography>
        {lang.level !== undefined && (
            <Typography component="span" sx={{ color: MUTED, fontSize: '0.68rem' }}>
                {LANGUAGE_LEVEL_LABELS[lang.level] ?? `Level ${lang.level}`}
            </Typography>
        )}
    </SkillRow>
);

// Awards are included explicitly because the older simplistic templates omit this profile field.
const AwardEntry = ({ award }: { award: ResumeAward }) => (
    <Entry>
        <EntryHeader>
            <Typography component="h3" sx={{ margin: 0, color: INK_DARK, fontSize: '0.84rem', fontWeight: 700 }}>
                {award.title}
            </Typography>
            {award.date && (
                <Typography component="span" sx={{ color: MUTED, fontSize: '0.7rem', whiteSpace: 'nowrap' }}>
                    {award.date}
                </Typography>
            )}
        </EntryHeader>
        {award.issuer && (
            <Typography sx={{ color: INK, fontSize: '0.74rem', fontWeight: 600, marginTop: 2 }}>
                {award.issuer}
            </Typography>
        )}
        {award.description && (
            <Typography sx={{ color: '#374151', fontSize: '0.74rem', lineHeight: 1.5, marginTop: 2 }}>
                {award.description}
            </Typography>
        )}
    </Entry>
);

// Hobby icons are profile-owned React nodes, so no platform-specific icon mapping is needed.
const HobbyEntry = ({ hobby }: { hobby: ResumeHobby }) => (
    <HobbyItem>
        {hobby.icon}
        <Typography component="span" sx={{ color: INK_DARK, fontSize: '0.74rem' }}>
            {hobby.label}
        </Typography>
    </HobbyItem>
);

const ReferenceEntry = ({ reference }: { reference: ResumeReference }) => (
    <ReferenceEntryWrap>
        <Typography component="h3" sx={{ margin: 0, color: INK_DARK, fontSize: '0.8rem', fontWeight: 700 }}>
            {reference.name}
        </Typography>
        {(reference.title || reference.company) && (
            <Typography sx={{ color: MUTED, fontSize: '0.73rem', marginTop: 2 }}>
                {[reference.title, reference.company].filter(Boolean).join(' · ')}
            </Typography>
        )}
        {reference.email && <Typography sx={{ color: '#374151', fontSize: '0.72rem' }}>{reference.email}</Typography>}
        {reference.phone && <Typography sx={{ color: '#374151', fontSize: '0.72rem' }}>{reference.phone}</Typography>}
    </ReferenceEntryWrap>
);

export const ClassicSerifResume = React.memo((props: ClassicSerifResumeProps) => {
    const {
        name,
        position,
        phone,
        email,
        website,
        address,
        summary,
        socialLinks = [],
        hobbies = [],
        experience = [],
        education = [],
        awards = [],
        skills = [],
        languages = [],
        references = []
    } = props.profile;

    // Empty contact values are omitted instead of leaving separators in the header.
    const contactDetails = [phone, email, website, address].filter(Boolean).join(' · ');
    const socialDetails = socialLinks
        .filter((link) => link.url)
        .map((link) => `${link.platform}: ${link.url}`)
        .join(' · ');
    // Available-only or empty reference lists use the standard fallback message.
    const namedReferences = references.filter((reference) => reference.name && !reference.available);

    return (
        <ResumeSheet>
            {/* Centered classic identity, contact, and optional social header. */}
            <Header>
                <Typography
                    component="h1"
                    sx={{
                        margin: 0,
                        color: INK_DARK,
                        fontFamily: SERIF_FONT,
                        fontSize: '30pt',
                        fontWeight: 700,
                        lineHeight: 1.1,
                        letterSpacing: 0.4
                    }}
                >
                    {name}
                </Typography>
                {position && (
                    <Typography
                        sx={{
                            marginTop: 6,
                            color: INK,
                            fontFamily: SERIF_FONT,
                            fontSize: '12pt',
                            fontStyle: 'italic'
                        }}
                    >
                        {position}
                    </Typography>
                )}
                {contactDetails && (
                    <Typography sx={{ marginTop: 10, color: MUTED, fontSize: '8pt', lineHeight: 1.5 }}>
                        {contactDetails}
                    </Typography>
                )}
                {socialDetails && (
                    <Typography sx={{ marginTop: 4, color: MUTED, fontSize: '7pt', lineHeight: 1.4 }}>
                        {socialDetails}
                    </Typography>
                )}
            </Header>

            <ResumeBody>
                {/* Summary is omitted when the optional profile field is empty. */}
                {summary && (
                    <Section>
                        <SectionHeading title="Summary" />
                        <Typography sx={{ color: '#374151', fontSize: '0.78rem', lineHeight: 1.65 }}>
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
                        {skills.map((skill, index) => (
                            <SkillRowView key={index} skill={skill} />
                        ))}
                    </Section>
                )}

                {languages.length > 0 && (
                    <Section>
                        <SectionHeading title="Languages" />
                        {languages.map((lang, index) => (
                            <LanguageRow key={index} lang={lang} />
                        ))}
                    </Section>
                )}

                {awards.length > 0 && (
                    <Section>
                        <SectionHeading title="Awards" />
                        {awards.map((award, index) => (
                            <AwardEntry key={index} award={award} />
                        ))}
                    </Section>
                )}

                {hobbies.length > 0 && (
                    <Section>
                        <SectionHeading title="Hobbies" />
                        <HobbyList>
                            {hobbies.map((hobby, index) => (
                                <HobbyEntry key={index} hobby={hobby} />
                            ))}
                        </HobbyList>
                    </Section>
                )}

                {/* References always render, with a useful fallback for minimal profiles. */}
                <Section>
                    <SectionHeading title="References" />
                    {namedReferences.length > 0 ? (
                        namedReferences.map((reference, index) => (
                            <ReferenceEntry key={index} reference={reference} />
                        ))
                    ) : (
                        <Typography sx={{ color: MUTED, fontSize: '0.76rem', fontStyle: 'italic' }}>
                            Available upon request.
                        </Typography>
                    )}
                </Section>
            </ResumeBody>
        </ResumeSheet>
    );
});

// Preview/story factory mirrors the other resume templates and defaults to Jane Doe.
export const classicSerifResume = prototypeComponent(ClassicSerifResume, {
    profile: ResumeJaneDoeSoftwareEngineer
});

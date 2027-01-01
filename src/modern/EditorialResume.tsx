import React from 'react';
import { GlobeIcon, MailIcon, MapPinIcon, PhoneIcon } from '@rightless/icons';
import { prototypeComponent, styledComponent } from '@presource/react';
import { ResumeJaneDoeSoftwareEngineer } from '../profile/standard';
import type {
    ResumeReference,
    ResumeSocialLink,
    StandardResumeProfile,
} from '../profile/standard';

export type EditorialResumeProps = {
    profile: StandardResumeProfile;
};

// Burgundy and warm cream create an editorial palette without a dark sidebar.
const BURGUNDY = '#8b1e3f';
const BURGUNDY_DARK = '#6f1732';
const CREAM = '#faf7f2';
const CREAM_BORDER = '#eadfd4';
const INK = '#29252a';
const MUTED = '#6b5f63';
const SERIF = 'Georgia, "Times New Roman", serif';
const SANS = '"Helvetica Neue", Arial, sans-serif';

// The A4 root is white and explicitly preserves the burgundy print colors.
const ResumeRoot = styledComponent('article', {
    width: '210mm',
    minHeight: '297mm',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    background: '#ffffff',
    color: INK,
    fontFamily: SANS,
    printColorAdjust: 'exact',
});

const EditorialHeader = styledComponent('header', {
    display: 'flex',
    alignItems: 'center',
    gap: '26px',
    padding: '32px 36px 24px',
    background: CREAM,
});

const HeaderCopy = styledComponent('div', {
    flex: 1,
    minWidth: 0,
});

const EditorialPhoto = styledComponent('img', {
    width: '104px',
    height: '124px',
    objectFit: 'cover',
    flexShrink: 0,
    border: `1px solid ${BURGUNDY}`,
    background: CREAM_BORDER,
}) as unknown as React.FC<React.ImgHTMLAttributes<HTMLImageElement>>;

const EditorialName = styledComponent('h1', {
    margin: 0,
    color: BURGUNDY_DARK,
    fontFamily: SERIF,
    fontSize: '42px',
    fontWeight: 400,
    lineHeight: 1.05,
    letterSpacing: '-1px',
});

const EditorialPosition = styledComponent('p', {
    margin: '8px 0 0',
    color: BURGUNDY,
    fontFamily: SERIF,
    fontSize: '18px',
    fontStyle: 'italic',
    lineHeight: 1.25,
});

const ContactLine = styledComponent('div', {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px 14px',
    marginTop: '16px',
    color: MUTED,
    fontSize: '10px',
    lineHeight: 1.4,
    textTransform: 'uppercase',
    letterSpacing: '0.5px',
});

const ContactItem = styledComponent('span', {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
});

const ContactIcon = styledComponent('span', {
    display: 'inline-flex',
    color: BURGUNDY,
    fontSize: '13px',
    flexShrink: 0,
});

// A double rule above a thin rule gives the page its magazine masthead finish.
const HeaderRule = styledComponent('div', {
    height: '5px',
    margin: '0 36px',
    borderTop: `2px solid ${BURGUNDY}`,
    borderBottom: `1px solid ${BURGUNDY}`,
});

const SummaryBlock = styledComponent('section', {
    margin: '24px 36px 0',
    padding: '14px 16px',
    background: CREAM,
    borderLeft: `4px solid ${BURGUNDY}`,
});

const SummaryLabel = styledComponent('h2', {
    margin: '0 0 7px',
    color: BURGUNDY,
    fontFamily: SANS,
    fontSize: '10px',
    fontWeight: 700,
    letterSpacing: '2px',
    textTransform: 'uppercase',
});

const SummaryLead = styledComponent('p', {
    margin: 0,
    color: INK,
    fontFamily: SERIF,
    fontSize: '16px',
    lineHeight: 1.65,
});

// The main story column and the cream sidebar use a 62/38 editorial split.
const BodyColumns = styledComponent('div', {
    display: 'grid',
    gridTemplateColumns: '62% 38%',
    flex: 1,
    alignItems: 'stretch',
    marginTop: '26px',
});

const MainColumn = styledComponent('div', {
    minWidth: 0,
    boxSizing: 'border-box',
    padding: '0 30px 30px 36px',
    display: 'flex',
    flexDirection: 'column',
    gap: '26px',
    background: '#ffffff',
});

const AsideColumn = styledComponent('aside', {
    minWidth: 0,
    boxSizing: 'border-box',
    padding: '0 28px 30px 26px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    background: CREAM,
    borderLeft: `1px solid ${CREAM_BORDER}`,
});

const Section = styledComponent('section', {
    minWidth: 0,
});

const SectionHeader = styledComponent('div', {
    marginBottom: '13px',
    paddingBottom: '6px',
    borderBottom: `1px solid ${BURGUNDY}`,
});

const SectionHeading = styledComponent('h2', {
    margin: 0,
    color: BURGUNDY_DARK,
    fontFamily: SANS,
    fontSize: '10px',
    fontWeight: 700,
    lineHeight: 1.2,
    letterSpacing: '2px',
    textTransform: 'uppercase',
});

const SectionTitle = ({ title }: { title: string }) => (
    <SectionHeader>
        <SectionHeading>{title}</SectionHeading>
    </SectionHeader>
);

const EditorialEntry = styledComponent('article', {
    minWidth: 0,
    marginBottom: '18px',
});

const EntryHeader = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '4px 10px',
});

const EditorialJobTitle = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontFamily: SERIF,
    fontSize: '17px',
    fontWeight: 400,
    lineHeight: 1.3,
});

const EditorialDate = styledComponent('p', {
    margin: 0,
    color: BURGUNDY,
    fontSize: '9px',
    fontWeight: 700,
    letterSpacing: '0.7px',
    textTransform: 'uppercase',
    whiteSpace: 'nowrap',
});

const CompanyLine = styledComponent('div', {
    display: 'flex',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '3px 6px',
    marginTop: '4px',
});

const CompanyText = styledComponent('p', {
    margin: 0,
    color: BURGUNDY,
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '0.4px',
    textTransform: 'uppercase',
});

const LocationText = styledComponent('span', {
    color: MUTED,
    fontSize: '10px',
});

const EntryDescription = styledComponent('p', {
    margin: '7px 0 0',
    color: MUTED,
    fontFamily: SERIF,
    fontSize: '12px',
    lineHeight: 1.65,
});

const BulletList = styledComponent('ul', {
    margin: '7px 0 0',
    paddingLeft: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
});

const BulletItem = styledComponent('li', {
    color: MUTED,
    fontFamily: SERIF,
    fontSize: '12px',
    lineHeight: 1.55,
});

const EducationList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
});

const EducationEntry = styledComponent('div', {
    minWidth: 0,
});

const EducationDegree = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontFamily: SERIF,
    fontSize: '15px',
    fontWeight: 400,
    lineHeight: 1.35,
});

const EducationMeta = styledComponent('p', {
    margin: '4px 0 0',
    color: BURGUNDY,
    fontSize: '10px',
    fontWeight: 700,
    lineHeight: 1.45,
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
});

const EducationDescription = styledComponent('p', {
    margin: '6px 0 0',
    color: MUTED,
    fontFamily: SERIF,
    fontSize: '11px',
    lineHeight: 1.55,
});

const AwardList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
});

const AwardEntry = styledComponent('div', {
    paddingLeft: '12px',
    borderLeft: `2px solid ${CREAM_BORDER}`,
});

const AwardTitle = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontFamily: SERIF,
    fontSize: '15px',
    fontWeight: 400,
    lineHeight: 1.35,
});

const AwardMeta = styledComponent('p', {
    margin: '4px 0 0',
    color: BURGUNDY,
    fontSize: '9px',
    fontWeight: 700,
    letterSpacing: '0.6px',
    textTransform: 'uppercase',
});

const AwardDescription = styledComponent('p', {
    margin: '5px 0 0',
    color: MUTED,
    fontFamily: SERIF,
    fontSize: '11px',
    lineHeight: 1.55,
});

const SkillList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '11px',
});

const SkillItem = styledComponent('div', {
    minWidth: 0,
});

const SkillLabel = styledComponent('span', {
    color: INK,
    fontFamily: SERIF,
    fontSize: '12px',
});

const SkillMeterTrack = styledComponent('div', {
    display: 'flex',
    gap: '3px',
    marginTop: '5px',
});

const SkillMark = styledComponent('span', {
    width: '12px',
    height: '3px',
    background: CREAM_BORDER,
});

const SkillMarkFilled = styledComponent('span', {
    width: '12px',
    height: '3px',
    background: BURGUNDY,
});

const LanguageList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
});

const LanguageRow = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
    paddingBottom: '5px',
    borderBottom: `1px solid ${CREAM_BORDER}`,
});

const LanguageName = styledComponent('span', {
    color: INK,
    fontFamily: SERIF,
    fontSize: '12px',
});

const LanguageLevel = styledComponent('span', {
    color: BURGUNDY,
    fontSize: '8px',
    fontWeight: 700,
    letterSpacing: '0.6px',
    textAlign: 'right',
    textTransform: 'uppercase',
});

const HobbyList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '9px',
});

const HobbyRow = styledComponent('div', {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
});

const HobbyIcon = styledComponent('span', {
    display: 'inline-flex',
    color: BURGUNDY,
    fontSize: '15px',
    flexShrink: 0,
});

const HobbyLabel = styledComponent('span', {
    color: INK,
    fontFamily: SERIF,
    fontSize: '12px',
});

const ReferenceList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '13px',
});

const ReferenceName = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontFamily: SERIF,
    fontSize: '12px',
    fontWeight: 400,
});

const ReferenceDetail = styledComponent('p', {
    margin: '3px 0 0',
    color: BURGUNDY,
    fontSize: '9px',
    lineHeight: 1.45,
    textTransform: 'uppercase',
    letterSpacing: '0.4px',
});

const ReferenceContact = styledComponent('p', {
    margin: '2px 0 0',
    color: MUTED,
    fontSize: '10px',
    lineHeight: 1.45,
});

const ReferenceNote = styledComponent('p', {
    margin: 0,
    color: MUTED,
    fontFamily: SERIF,
    fontSize: '11px',
    fontStyle: 'italic',
    lineHeight: 1.5,
});

const SocialList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
});

// Anchor-specific attributes are not included by styledComponent's generic HTMLAttributes type.
const SocialLink = styledComponent('a', {
    display: 'flex',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '4px',
    color: BURGUNDY_DARK,
    fontSize: '10px',
    lineHeight: 1.4,
    textDecoration: 'none',
}) as unknown as React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement>>;

const SocialPlatform = styledComponent('span', {
    color: BURGUNDY,
    fontSize: '8px',
    fontWeight: 700,
    letterSpacing: '0.8px',
    textTransform: 'uppercase',
});

const LANGUAGE_LEVEL_LABELS: Record<number, string> = {
    1: 'Basic',
    2: 'Intermediate',
    3: 'Fluent',
    4: 'Advanced',
    5: 'Native',
};

const SKILL_LEVEL_LABELS: Record<number, string> = {
    1: 'Beginner',
    2: 'Intermediate',
    3: 'Proficient',
    4: 'Advanced',
    5: 'Expert',
};

// Preserve explicit schemes while making protocol-less social URLs absolute HTTPS links.
const normalizeSocialHref = (url: string): string => {
    const value = url.trim();
    if (/^[a-z][a-z\d+\-.]*:/i.test(value)) {
        return value;
    }
    if (value.startsWith('//')) {
        return `https:${value}`;
    }
    return `https://${value}`;
};

// Social links are rendered as anchors in the aside, with both platform and URL visible.
const SocialLinks = ({ links }: { links: ResumeSocialLink[] }) => (
    <SocialList>
        {links.map((link, index) => (
            <SocialLink
                key={`${link.platform}-${index}`}
                href={normalizeSocialHref(link.url)}
                target="_blank"
                rel="noreferrer"
            >
                <SocialPlatform>{link.platform}</SocialPlatform>
                <span>{link.url}</span>
            </SocialLink>
        ))}
    </SocialList>
);

// Clamp optional skill levels to the five-mark scale and tolerate non-numeric input.
const SkillMeter = ({ level }: { level: number }) => {
    const normalizedLevel = Number.isFinite(level)
        ? Math.max(0, Math.min(5, Math.round(level)))
        : 0;

    return (
        <SkillMeterTrack
            aria-label={`Skill level ${normalizedLevel} of 5: ${SKILL_LEVEL_LABELS[normalizedLevel] ?? 'Unrated'}`}
        >
            {Array.from({ length: 5 }).map((_, index) =>
                index < normalizedLevel ? (
                    <SkillMarkFilled key={index} aria-hidden="true" />
                ) : (
                    <SkillMark key={index} aria-hidden="true" />
                ),
            )}
        </SkillMeterTrack>
    );
};

// Available references use a note; named references retain their contact details.
const References = ({ references }: { references: ResumeReference[] }) => (
    <ReferenceList>
        {references.map((reference, index) => {
            if (reference.available) {
                return (
                    <ReferenceNote key={index}>
                        References available upon request
                    </ReferenceNote>
                );
            }

            return (
                <div key={index}>
                    <ReferenceName>{reference.name}</ReferenceName>
                    {(reference.title || reference.company) && (
                        <ReferenceDetail>
                            {[reference.title, reference.company].filter(Boolean).join(' · ')}
                        </ReferenceDetail>
                    )}
                    {reference.email && (
                        <ReferenceContact>{reference.email}</ReferenceContact>
                    )}
                    {reference.phone && (
                        <ReferenceContact>{reference.phone}</ReferenceContact>
                    )}
                </div>
            );
        })}
    </ReferenceList>
);

export const EditorialResume = React.memo((props: EditorialResumeProps) => {
    // Optional collections default to empty arrays so minimal JSON profiles are safe.
    const {
        name,
        position,
        photo,
        phone,
        email,
        website,
        address,
        summary,
        socialLinks = [],
        hobbies = [],
        experience = [],
        education = [],
        skills = [],
        languages = [],
        awards = [],
        references = [],
    } = props.profile;

    return (
        <ResumeRoot>
            <EditorialHeader>
                <HeaderCopy>
                    <EditorialName>{name}</EditorialName>
                    {position && (
                        <EditorialPosition>{position}</EditorialPosition>
                    )}
                    {(phone || email || website || address) && (
                        <ContactLine>
                            {phone && (
                                <ContactItem>
                                    <ContactIcon><PhoneIcon size={13} /></ContactIcon>
                                    <span>{phone}</span>
                                </ContactItem>
                            )}
                            {email && (
                                <ContactItem>
                                    <ContactIcon><MailIcon size={13} /></ContactIcon>
                                    <span>{email}</span>
                                </ContactItem>
                            )}
                            {website && (
                                <ContactItem>
                                    <ContactIcon><GlobeIcon size={13} /></ContactIcon>
                                    <span>{website}</span>
                                </ContactItem>
                            )}
                            {address && (
                                <ContactItem>
                                    <ContactIcon><MapPinIcon size={13} /></ContactIcon>
                                    <span>{address}</span>
                                </ContactItem>
                            )}
                        </ContactLine>
                    )}
                </HeaderCopy>
                {photo && <EditorialPhoto src={photo} alt={name} />}
            </EditorialHeader>
            <HeaderRule />

            {summary && (
                <SummaryBlock>
                    <SummaryLabel>Profile</SummaryLabel>
                    <SummaryLead>{summary}</SummaryLead>
                </SummaryBlock>
            )}

            <BodyColumns>
                <MainColumn>
                    {experience.length > 0 && (
                        <Section>
                            <SectionTitle title="Experience" />
                            {experience.map((exp, index) => (
                                <EditorialEntry key={index}>
                                    <EntryHeader>
                                        <EditorialJobTitle>{exp.title}</EditorialJobTitle>
                                        <EditorialDate>
                                            {exp.startDate} – {exp.endDate ?? 'Present'}
                                        </EditorialDate>
                                    </EntryHeader>
                                    <CompanyLine>
                                        <CompanyText>{exp.company}</CompanyText>
                                        {exp.location && (
                                            <LocationText>{exp.location}</LocationText>
                                        )}
                                    </CompanyLine>
                                    {exp.description && (
                                        <EntryDescription>{exp.description}</EntryDescription>
                                    )}
                                    {exp.bullets && exp.bullets.length > 0 && (
                                        <BulletList>
                                            {exp.bullets.map((bullet, bulletIndex) => (
                                                <BulletItem key={bulletIndex}>
                                                    {bullet}
                                                </BulletItem>
                                            ))}
                                        </BulletList>
                                    )}
                                </EditorialEntry>
                            ))}
                        </Section>
                    )}

                    {education.length > 0 && (
                        <Section>
                            <SectionTitle title="Education" />
                            <EducationList>
                                {education.map((edu, index) => (
                                    <EducationEntry key={index}>
                                        <EducationDegree>{edu.degree}</EducationDegree>
                                        <EducationMeta>
                                            {edu.institution}
                                            {edu.location ? ` · ${edu.location}` : ''}
                                        </EducationMeta>
                                        {edu.graduationDate && (
                                            <EducationMeta>{edu.graduationDate}</EducationMeta>
                                        )}
                                        {edu.description && (
                                            <EducationDescription>
                                                {edu.description}
                                            </EducationDescription>
                                        )}
                                    </EducationEntry>
                                ))}
                            </EducationList>
                        </Section>
                    )}

                    {awards.length > 0 && (
                        <Section>
                            <SectionTitle title="Awards" />
                            <AwardList>
                                {awards.map((award, index) => (
                                    <AwardEntry key={index}>
                                        <AwardTitle>{award.title}</AwardTitle>
                                        {(award.issuer || award.date) && (
                                            <AwardMeta>
                                                {[award.issuer, award.date]
                                                    .filter(Boolean)
                                                    .join(' · ')}
                                            </AwardMeta>
                                        )}
                                        {award.description && (
                                            <AwardDescription>
                                                {award.description}
                                            </AwardDescription>
                                        )}
                                    </AwardEntry>
                                ))}
                            </AwardList>
                        </Section>
                    )}
                </MainColumn>

                <AsideColumn>
                    {skills.length > 0 && (
                        <Section>
                            <SectionTitle title="Skills" />
                            <SkillList>
                                {skills.map((skill, index) => (
                                    <SkillItem key={index}>
                                        <SkillLabel>{skill.label}</SkillLabel>
                                        {skill.level !== undefined && (
                                            <SkillMeter level={skill.level} />
                                        )}
                                    </SkillItem>
                                ))}
                            </SkillList>
                        </Section>
                    )}

                    {languages.length > 0 && (
                        <Section>
                            <SectionTitle title="Languages" />
                            <LanguageList>
                                {languages.map((lang, index) => (
                                    <LanguageRow key={index}>
                                        <LanguageName>{lang.language}</LanguageName>
                                        {lang.level && (
                                            <LanguageLevel>
                                                {LANGUAGE_LEVEL_LABELS[lang.level] ?? ''}
                                            </LanguageLevel>
                                        )}
                                    </LanguageRow>
                                ))}
                            </LanguageList>
                        </Section>
                    )}

                    {hobbies.length > 0 && (
                        <Section>
                            <SectionTitle title="Hobbies" />
                            <HobbyList>
                                {hobbies.map((hobby, index) => (
                                    <HobbyRow key={index}>
                                        <HobbyIcon>{hobby.icon}</HobbyIcon>
                                        <HobbyLabel>{hobby.label}</HobbyLabel>
                                    </HobbyRow>
                                ))}
                            </HobbyList>
                        </Section>
                    )}

                    {references.length > 0 && (
                        <Section>
                            <SectionTitle title="References" />
                            <References references={references} />
                        </Section>
                    )}

                    {socialLinks.length > 0 && (
                        <Section>
                            <SectionTitle title="Connect" />
                            <SocialLinks links={socialLinks} />
                        </Section>
                    )}
                </AsideColumn>
            </BodyColumns>
        </ResumeRoot>
    );
});

export const editorialResume = prototypeComponent(EditorialResume, {
    profile: ResumeJaneDoeSoftwareEngineer,
});

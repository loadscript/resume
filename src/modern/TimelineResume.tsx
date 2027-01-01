import React from 'react';
import { GlobeIcon, MailIcon, MapPinIcon, PhoneIcon } from '@rightless/icons';
import { prototypeComponent, styledComponent } from '@presource/react';
import { ResumeJaneDoeSoftwareEngineer } from '../profile/standard';
import type {
    ResumeReference,
    ResumeSocialLink,
    StandardResumeProfile,
} from '../profile/standard';

export type TimelineResumeProps = {
    profile: StandardResumeProfile;
};

// Teal accents keep this template light while distinguishing it from the dark modern sidebars.
const TEAL = '#0f766e';
const TEAL_DARK = '#115e59';
const TEAL_PALE = '#f0fdfa';
const TEAL_BORDER = '#ccfbf1';
const INK = '#1f2937';
const MUTED = '#52605f';

// The root is an explicit A4 surface and preserves accent colors when printed.
const ResumeRoot = styledComponent('article', {
    width: '210mm',
    minHeight: '297mm',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    background: '#ffffff',
    color: INK,
    fontFamily: '"Segoe UI", Roboto, Arial, sans-serif',
    printColorAdjust: 'exact',
});

// The pale header band and accent rule provide the primary visual identity.
const HeaderBand = styledComponent('header', {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: '24px',
    padding: '30px 34px 26px',
    background: TEAL_PALE,
    borderBottom: `3px solid ${TEAL}`,
});

const HeaderAccent = styledComponent('div', {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '6px',
    background: TEAL,
});

const HeaderCopy = styledComponent('div', {
    flex: 1,
    minWidth: 0,
});

const HeaderPhoto = styledComponent('img', {
    width: '96px',
    height: '96px',
    borderRadius: '18px',
    objectFit: 'cover',
    flexShrink: 0,
    border: `3px solid ${TEAL}`,
    background: TEAL_BORDER,
}) as unknown as React.FC<React.ImgHTMLAttributes<HTMLImageElement>>;

const NameText = styledComponent('h1', {
    margin: 0,
    color: TEAL_DARK,
    fontSize: '30px',
    fontWeight: 800,
    lineHeight: 1.1,
    letterSpacing: '-0.5px',
});

const PositionText = styledComponent('p', {
    margin: '7px 0 0',
    color: TEAL,
    fontSize: '14px',
    fontWeight: 700,
    letterSpacing: '0.4px',
});

const ContactLine = styledComponent('div', {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px 14px',
    marginTop: '14px',
    color: MUTED,
    fontSize: '11px',
    lineHeight: 1.4,
});

const ContactItem = styledComponent('span', {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
});

const ContactIcon = styledComponent('span', {
    display: 'inline-flex',
    color: TEAL,
    fontSize: '13px',
    flexShrink: 0,
});

const SocialRow = styledComponent('div', {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px 12px',
    marginTop: '10px',
});

// Anchor-specific attributes are not included by styledComponent's generic HTMLAttributes type.
const SocialLink = styledComponent('a', {
    color: TEAL_DARK,
    fontSize: '10px',
    fontWeight: 700,
    textDecoration: 'none',
}) as unknown as React.FC<React.AnchorHTMLAttributes<HTMLAnchorElement>>;

const SocialPlatform = styledComponent('span', {
    marginRight: '4px',
    textTransform: 'uppercase',
    letterSpacing: '0.7px',
});

// A two-column grid leaves a narrow gutter without introducing a dark sidebar.
const BodyColumns = styledComponent('div', {
    display: 'grid',
    gridTemplateColumns: '64% 34%',
    columnGap: '2%',
    flex: 1,
    alignItems: 'stretch',
});

const MainColumn = styledComponent('div', {
    minWidth: 0,
    boxSizing: 'border-box',
    padding: '26px 28px 30px 34px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
    background: '#ffffff',
});

const AsideColumn = styledComponent('aside', {
    minWidth: 0,
    boxSizing: 'border-box',
    padding: '26px 26px 30px 22px',
    display: 'flex',
    flexDirection: 'column',
    gap: '22px',
    background: TEAL_PALE,
    borderLeft: `1px solid ${TEAL_BORDER}`,
});

const Section = styledComponent('section', {
    minWidth: 0,
});

const SectionHeader = styledComponent('div', {
    marginBottom: '12px',
    paddingBottom: '7px',
    borderBottom: `1px solid ${TEAL_BORDER}`,
});

const SectionHeading = styledComponent('h2', {
    margin: 0,
    color: TEAL_DARK,
    fontSize: '11px',
    fontWeight: 800,
    lineHeight: 1.2,
    letterSpacing: '1.6px',
    textTransform: 'uppercase',
});

// SectionTitle keeps heading spacing consistent across main and aside sections.
const SectionTitle = ({ title }: { title: string }) => (
    <SectionHeader>
        <SectionHeading>{title}</SectionHeading>
    </SectionHeader>
);

const SummaryText = styledComponent('p', {
    margin: 0,
    color: '#334155',
    fontSize: '12px',
    lineHeight: 1.7,
});

// Experience uses a continuous accent rail with a dot for every role.
const Timeline = styledComponent('div', {
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    paddingLeft: '18px',
});

const TimelineLine = styledComponent('div', {
    position: 'absolute',
    top: '5px',
    bottom: '5px',
    left: '5px',
    width: '2px',
    background: TEAL_BORDER,
});

const TimelineEntry = styledComponent('article', {
    position: 'relative',
    minWidth: 0,
});

const TimelineDot = styledComponent('span', {
    position: 'absolute',
    top: '4px',
    left: '-18px',
    width: '8px',
    height: '8px',
    boxSizing: 'content-box',
    borderRadius: '50%',
    background: TEAL,
    border: `2px solid ${TEAL_PALE}`,
});

const EntryHeader = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '4px 10px',
});

const JobTitle = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontSize: '14px',
    fontWeight: 700,
    lineHeight: 1.3,
});

const DateText = styledComponent('p', {
    margin: 0,
    color: TEAL,
    fontSize: '10px',
    fontWeight: 700,
    whiteSpace: 'nowrap',
});

const CompanyLine = styledComponent('div', {
    display: 'flex',
    alignItems: 'baseline',
    flexWrap: 'wrap',
    gap: '3px 6px',
    marginTop: '3px',
});

const CompanyText = styledComponent('p', {
    margin: 0,
    color: TEAL_DARK,
    fontSize: '12px',
    fontWeight: 700,
});

const LocationText = styledComponent('span', {
    color: MUTED,
    fontSize: '10px',
});

const EntryDescription = styledComponent('p', {
    margin: '6px 0 0',
    color: MUTED,
    fontSize: '11px',
    lineHeight: 1.6,
});

const BulletList = styledComponent('ul', {
    margin: '6px 0 0',
    paddingLeft: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '3px',
});

const BulletItem = styledComponent('li', {
    color: MUTED,
    fontSize: '11px',
    lineHeight: 1.55,
});

const AsideEntry = styledComponent('div', {
    marginBottom: '12px',
});

const AsideEntryTitle = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontSize: '12px',
    fontWeight: 700,
    lineHeight: 1.35,
});

const AsideEntryMeta = styledComponent('p', {
    margin: '3px 0 0',
    color: MUTED,
    fontSize: '10px',
    lineHeight: 1.45,
});

const AsideDescription = styledComponent('p', {
    margin: '5px 0 0',
    color: MUTED,
    fontSize: '10px',
    lineHeight: 1.5,
});

const SkillList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
});

const SkillItem = styledComponent('div', {
    minWidth: 0,
});

const SkillLabel = styledComponent('span', {
    color: INK,
    fontSize: '11px',
    fontWeight: 600,
});

const SkillDotsRow = styledComponent('div', {
    display: 'flex',
    gap: '4px',
    marginTop: '5px',
});

const SkillDot = styledComponent('span', {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: TEAL_BORDER,
});

const SkillDotFilled = styledComponent('span', {
    width: '8px',
    height: '8px',
    borderRadius: '50%',
    background: TEAL,
});

const LanguageList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '7px',
});

const LanguageRow = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    gap: '8px',
});

const LanguageName = styledComponent('span', {
    color: INK,
    fontSize: '11px',
    fontWeight: 600,
});

const LanguageLevel = styledComponent('span', {
    color: MUTED,
    fontSize: '9px',
    textAlign: 'right',
});

const AwardList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
});

const AwardTitle = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontSize: '11px',
    fontWeight: 700,
    lineHeight: 1.35,
});

const HobbyList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
});

const HobbyRow = styledComponent('div', {
    display: 'flex',
    alignItems: 'center',
    gap: '7px',
});

const HobbyIcon = styledComponent('span', {
    display: 'inline-flex',
    color: TEAL,
    fontSize: '15px',
    flexShrink: 0,
});

const HobbyLabel = styledComponent('span', {
    color: INK,
    fontSize: '11px',
});

const ReferenceList = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
});

const ReferenceName = styledComponent('h3', {
    margin: 0,
    color: INK,
    fontSize: '11px',
    fontWeight: 700,
});

const ReferenceDetail = styledComponent('p', {
    margin: '3px 0 0',
    color: MUTED,
    fontSize: '10px',
    lineHeight: 1.45,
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
    fontSize: '10px',
    fontStyle: 'italic',
    lineHeight: 1.5,
});

const LANGUAGE_LEVEL_LABELS: Record<number, string> = {
    1: 'Basic',
    2: 'Intermediate',
    3: 'Fluent',
    4: 'Advanced',
    5: 'Native',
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

// Social links remain real anchors so handles and URLs are usable in the dashboard.
const SocialLinks = ({ links }: { links: ResumeSocialLink[] }) => (
    <SocialRow>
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
    </SocialRow>
);

// Levels are clamped to the five-dot scale; malformed or missing values never break rendering.
const SkillDots = ({ level }: { level: number }) => {
    const normalizedLevel = Number.isFinite(level)
        ? Math.max(0, Math.min(5, Math.round(level)))
        : 0;

    return (
        <SkillDotsRow aria-label={`Skill level ${normalizedLevel} of 5`}>
            {Array.from({ length: 5 }).map((_, index) =>
                index < normalizedLevel ? (
                    <SkillDotFilled key={index} aria-hidden="true" />
                ) : (
                    <SkillDot key={index} aria-hidden="true" />
                ),
            )}
        </SkillDotsRow>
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

export const TimelineResume = React.memo((props: TimelineResumeProps) => {
    // Empty-array defaults make omitted JSON profile collections safe to render.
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
            <HeaderBand>
                <HeaderAccent />
                {photo && <HeaderPhoto src={photo} alt={name} />}
                <HeaderCopy>
                    <NameText>{name}</NameText>
                    {position && <PositionText>{position}</PositionText>}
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
                    {socialLinks.length > 0 && <SocialLinks links={socialLinks} />}
                </HeaderCopy>
            </HeaderBand>

            <BodyColumns>
                <MainColumn>
                    {summary && (
                        <Section>
                            <SectionTitle title="Summary" />
                            <SummaryText>{summary}</SummaryText>
                        </Section>
                    )}

                    {experience.length > 0 && (
                        <Section>
                            <SectionTitle title="Experience" />
                            <Timeline>
                                <TimelineLine />
                                {experience.map((exp, index) => (
                                    <TimelineEntry key={index}>
                                        <TimelineDot />
                                        <EntryHeader>
                                            <JobTitle>{exp.title}</JobTitle>
                                            <DateText>
                                                {exp.startDate} – {exp.endDate ?? 'Present'}
                                            </DateText>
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
                                    </TimelineEntry>
                                ))}
                            </Timeline>
                        </Section>
                    )}
                </MainColumn>

                <AsideColumn>
                    {education.length > 0 && (
                        <Section>
                            <SectionTitle title="Education" />
                            {education.map((edu, index) => (
                                <AsideEntry key={index}>
                                    <AsideEntryTitle>{edu.degree}</AsideEntryTitle>
                                    <AsideEntryMeta>{edu.institution}</AsideEntryMeta>
                                    {(edu.graduationDate || edu.location) && (
                                        <AsideEntryMeta>
                                            {[edu.graduationDate, edu.location]
                                                .filter(Boolean)
                                                .join(' · ')}
                                        </AsideEntryMeta>
                                    )}
                                    {edu.description && (
                                        <AsideDescription>{edu.description}</AsideDescription>
                                    )}
                                </AsideEntry>
                            ))}
                        </Section>
                    )}

                    {skills.length > 0 && (
                        <Section>
                            <SectionTitle title="Skills" />
                            <SkillList>
                                {skills.map((skill, index) => (
                                    <SkillItem key={index}>
                                        <SkillLabel>{skill.label}</SkillLabel>
                                        {skill.level !== undefined && (
                                            <SkillDots level={skill.level} />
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

                    {awards.length > 0 && (
                        <Section>
                            <SectionTitle title="Awards" />
                            <AwardList>
                                {awards.map((award, index) => (
                                    <div key={index}>
                                        <AwardTitle>{award.title}</AwardTitle>
                                        {(award.issuer || award.date) && (
                                            <AsideEntryMeta>
                                                {[award.issuer, award.date]
                                                    .filter(Boolean)
                                                    .join(' · ')}
                                            </AsideEntryMeta>
                                        )}
                                        {award.description && (
                                            <AsideDescription>
                                                {award.description}
                                            </AsideDescription>
                                        )}
                                    </div>
                                ))}
                            </AwardList>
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
                </AsideColumn>
            </BodyColumns>
        </ResumeRoot>
    );
});

export const timelineResume = prototypeComponent(TimelineResume, {
    profile: ResumeJaneDoeSoftwareEngineer,
});

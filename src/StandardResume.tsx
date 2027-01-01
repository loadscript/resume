import React from 'react';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
// Inline SVG glyphs (currentColor) from the workspace icon package
import { PhoneIcon, MailIcon } from '@rightless/icons';
import { prototypeComponent, styledComponent } from '@presource/react';
import { ResumeTinaRetails, StandardResumeProfile } from './profile/standard';

export type StandardResumeProps = {
    profile: StandardResumeProfile;
    children?: React.ReactNode;
};

// ============================================================
// Layout — page-level structure containers
// ============================================================

// A4-sized root container for the resume page
const ResumeRoot = styledComponent('div', {
    width: '210mm',
    minHeight: '297mm',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
});

// Gradient header bar — uses hardcoded blue gradient instead of MUI theme tokens
// so it works without MUI's sx processing
const HeaderBar = styledComponent('div', {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    gap: 24,
    padding: '28px 32px',
    color: '#fff',
    background: 'linear-gradient(120deg, #2196f3 0%, #64b5f6 60%, #90caf9 100%)',
    overflow: 'hidden',
});

// Decorative circle in header background — replaces ::after pseudo-element
// (styledComponent's input type only accepts React.CSSProperties keys, so
// pseudo-selectors like &::after cannot be used)
const DecorativeCircle = styledComponent('div', {
    position: 'absolute',
    top: -40,
    right: -40,
    width: 180,
    height: 180,
    borderRadius: '50%',
    background: 'rgba(255,255,255,0.12)',
    pointerEvents: 'none',
});

// Header text content — sits above the decorative circle in z-order
const HeaderContent = styledComponent('div', {
    zIndex: 1,
});

// Circular photo image — cast to accept img-specific attributes (src, alt)
// because BuilderType<T> only includes React.HTMLAttributes<HTMLElement>
const PhotoImg = styledComponent('img', {
    width: 92,
    height: 92,
    borderRadius: '50%',
    objectFit: 'cover',
    flexShrink: 0,
    border: '4px solid rgba(255,255,255,0.85)',
    boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
    zIndex: 1,
}) as unknown as React.FC<React.ImgHTMLAttributes<HTMLImageElement>>;

// Two-column body wrapper
const BodyColumns = styledComponent('div', {
    display: 'flex',
    flex: 1,
});

// Left sidebar — 28% width with subtle blue gradient background
const LeftSidebar = styledComponent('div', {
    width: '28%',
    flexShrink: 0,
    background: 'linear-gradient(180deg, #e3f2fd 0%, #f5fbff 100%)',
    borderRight: '1px solid #42a5f5',
    padding: '24px 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
});

// Right main column — the rest of the space, white background
const RightMain = styledComponent('div', {
    flex: 1,
    padding: '24px 32px',
    display: 'flex',
    flexDirection: 'column',
    gap: 24,
    background: '#fff',
});

// ============================================================
// Section heading components — replaces former Box + Typography + Divider combo
// ============================================================

// Small blue accent bar displayed before the section title
// borderRadius: 8 matches MUI's sx borderRadius: 2 (2 * 4px default shape.borderRadius)
const SectionAccentBar = styledComponent('div', {
    width: 18,
    height: 3,
    borderRadius: 8,
    background: '#1976d2',
    flexShrink: 0,
});

// Row containing accent bar + title text (flex layout)
const SectionTitleRow = styledComponent('div', {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
});

// Thin colored divider line under each section heading
const SectionDividerLine = styledComponent('div', {
    marginTop: 6,
    height: 1,
    background: '#42a5f5',
    opacity: 0.5,
});

// Wrapper for each section heading block — provides consistent bottom margin
const SectionHeadingWrapper = styledComponent('div', {
    marginBottom: 10,
});

// Reusable section heading component (accent bar + uppercase title + divider line)
const SectionHeading = ({ title }: { title: string }) => (
    <SectionHeadingWrapper>
        <SectionTitleRow>
            <SectionAccentBar />
            <Typography
                variant="subtitle1"
                sx={{
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: 1.5,
                    fontSize: '0.75rem',
                    color: 'primary.main',
                }}
            >
                {title}
            </Typography>
        </SectionTitleRow>
        <SectionDividerLine />
    </SectionHeadingWrapper>
);

// ============================================================
// Contact section
// ============================================================

// Container for contact items (phone, email, website, address)
const ContactBlock = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    marginTop: 4,
});

// Row for each contact item — icon + text on a horizontal line
const ContactRow = styledComponent('div', {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
});

// Wrapper span for contact icons — sets color and size via CSS (MUI SvgIcon uses currentColor)
const ContactIconWrap = styledComponent('span', {
    display: 'inline-flex',
    color: '#1976d2',
    fontSize: '0.9rem',
});

// ============================================================
// Skills section
// ============================================================

// Unordered list for skill items — no bullets, compact spacing
const SkillsList = styledComponent('ul', {
    margin: 0,
    marginTop: 4,
    padding: 0,
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 8.8,
});

// Row for skill label + level text on the same line
const SkillRow = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 3.2,
});

// Progress bar track for skill level
// borderRadius: 12 matches MUI's sx borderRadius: 3 (3 * 4px default shape.borderRadius)
const SkillBarTrack = styledComponent('div', {
    height: 5,
    borderRadius: 12,
    background: 'rgba(33,150,243,0.18)',
    overflow: 'hidden',
});

// Progress bar fill — width is dynamic based on skill level (1-5 scale)
// borderRadius: 12 matches MUI's sx borderRadius: 3 (3 * 4px default shape.borderRadius)
const SkillBarFill = styledComponent<{ level: number }>('div', {
    height: '100%',
    borderRadius: 12,
    background: 'linear-gradient(90deg, #2196f3, #64b5f6)',
    width: ({ level }) => `${(level / 5) * 100}%`,
});

// ============================================================
// Languages section
// ============================================================

// Container for language rows
const LanguageBlock = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: 4,
    marginTop: 4,
});

// Row for language name + level chip
const LanguageRow = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
});

// ============================================================
// Experience / Education entries
// ============================================================

// Row for entry title + date on the same line, wrapping on narrow widths
const EntryHeader = styledComponent('div', {
    display: 'flex',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    alignItems: 'baseline',
});

// Styled date badge — pill-shaped with colored background
const DateBadge = styledComponent('div', {
    fontSize: '0.7rem',
    fontWeight: 600,
    color: '#1976d2',
    background: 'rgba(33,150,243,0.1)',
    padding: '2px 8px',
    borderRadius: 4,
});

// ============================================================
// Bullet point list
// ============================================================

// Unordered list for bullet points — no markers, compact gap
const BulletList = styledComponent('ul', {
    margin: 0,
    marginTop: 4,
    padding: 0,
    listStyle: 'none',
    display: 'flex',
    flexDirection: 'column',
    gap: 3.2,
});

// Individual bullet item — flex row with dot
const BulletItem = styledComponent('li', {
    display: 'flex',
    alignItems: 'flex-start',
    gap: 8,
});

// Small colored dot serving as bullet marker
const BulletDot = styledComponent('div', {
    marginTop: 7,
    width: 5,
    height: 5,
    borderRadius: '50%',
    background: '#1976d2',
    flexShrink: 0,
});

// ============================================================
// References section
// ============================================================

// Container for reference entries (filtered to only those with names)
const ReferenceBlock = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    marginTop: 4,
});

// ============================================================
// Section content wrappers — used in the right column for each content block
// ============================================================

// Generic content block wrapper for sections like Experience, Education, etc.
// gap=16 matches MUI spacing 2
const SectionContentLarge = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    marginTop: 4,
});

// Smaller gap variant for Education (gap=12 matches MUI spacing 1.5)
const SectionContentSmall = styledComponent('div', {
    display: 'flex',
    flexDirection: 'column',
    gap: 12,
    marginTop: 4,
});

// ============================================================
// Main component
// ============================================================

// Component-specific skill level label map (1-5 scale)
const SKILL_LEVEL_LABELS: Record<number, string> = {
    1: 'Beginner',
    2: 'Intermediate',
    3: 'Proficient',
    4: 'Advanced',
    5: 'Expert',
};

// Component-specific language level label map (1-5 scale)
const LANGUAGE_LEVEL_LABELS: Record<number, string> = {
    1: 'Basic',
    2: 'Intermediate',
    3: 'Fluent',
    4: 'Advanced',
    5: 'Native',
};

// Standard Resume / Cover Letter (when children is passed)
export const StandardResume = React.memo((props: StandardResumeProps) => {
    const { children } = props;
    // When children are provided, the component renders in cover letter mode
    // (hides most sections and shows the children as cover letter body text)
    const isCoverLetter = Boolean(children);

    const {
        name,
        position,
        photo,
        phone,
        email,
        website,
        address,
        summary,
        experience = [],
        education = [],
        skills = [],
        languages = [],
        references = [],
    } = props.profile;

    return (
        <ResumeRoot>
            {/* ── Header ── */}
            <HeaderBar>
                <DecorativeCircle />
                {photo && <PhotoImg src={photo} alt={name} />}
                <HeaderContent>
                    <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1.1, letterSpacing: 0.5, color: '#fff' }}>
                        {name}
                    </Typography>
                    {position && (
                        <Typography
                            variant="subtitle1"
                            // mt:4 (MUI spacing) keeps the layout consistent; using inline sx for a single
                            // Typography is acceptable here since creating a full styled component for
                            // one-off text styling would be disproportionate
                            sx={{
                                mt: 0.5,
                                color: 'rgba(255,255,255,0.92)',
                                fontWeight: 500,
                                letterSpacing: 0.5,
                            }}
                        >
                            {position}
                        </Typography>
                    )}
                </HeaderContent>
            </HeaderBar>

            {/* ── Two-column body ── */}
            <BodyColumns>
                {/* ── Left sidebar ── */}
                <LeftSidebar>
                    {/* Contact */}
                    <div>
                        <SectionHeading title="Contact" />
                        <ContactBlock>
                            {phone && (
                                <ContactRow>
                                    <ContactIconWrap>
                                        <PhoneIcon size={24} />
                                    </ContactIconWrap>
                                    <Typography variant="body2">{phone}</Typography>
                                </ContactRow>
                            )}
                            {email && (
                                <ContactRow>
                                    <ContactIconWrap>
                                        <MailIcon size={24} />
                                    </ContactIconWrap>
                                    <Typography variant="body2">{email}</Typography>
                                </ContactRow>
                            )}
                            {website && <Typography variant="body2">{website}</Typography>}
                            {address && <Typography variant="body2">{address}</Typography>}
                        </ContactBlock>
                    </div>

                    {/* Skills — hidden in cover letter mode */}
                    {!isCoverLetter && skills.length > 0 && (
                        <div>
                            <SectionHeading title="Skills" />
                            <SkillsList>
                                {skills.map((skill, index) => (
                                    <li key={index}>
                                        <SkillRow>
                                            <Typography variant="body2" sx={{ lineHeight: 1.3, fontWeight: 500 }}>
                                                {skill.label}
                                            </Typography>
                                            {skill.level && SKILL_LEVEL_LABELS[skill.level] && (
                                                <Typography
                                                    variant="caption"
                                                    sx={{ color: 'primary', lineHeight: 1, fontWeight: 600 }}
                                                >
                                                    {SKILL_LEVEL_LABELS[skill.level]}
                                                </Typography>
                                            )}
                                        </SkillRow>
                                        {skill.level && (
                                            <SkillBarTrack>
                                                <SkillBarFill level={skill.level} />
                                            </SkillBarTrack>
                                        )}
                                    </li>
                                ))}
                            </SkillsList>
                        </div>
                    )}

                    {/* Languages — hidden in cover letter mode */}
                    {!isCoverLetter && languages.length > 0 && (
                        <div>
                            <SectionHeading title="Languages" />
                            <LanguageBlock>
                                {languages.map((lang, index) => (
                                    <LanguageRow key={index}>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {lang.language}
                                        </Typography>
                                        {lang.level && LANGUAGE_LEVEL_LABELS[lang.level] && (
                                            <Chip
                                                label={LANGUAGE_LEVEL_LABELS[lang.level]}
                                                size="small"
                                                // Chip sx kept here because it's a complex MUI component;
                                                // extracting it to a styled component would require
                                                // wrapping MUI's Chip which adds unnecessary indirection
                                                sx={{
                                                    height: 20,
                                                    fontSize: '0.65rem',
                                                    fontWeight: 600,
                                                    color: '#1565c0',
                                                    bgcolor: 'rgba(33,150,243,0.14)',
                                                }}
                                            />
                                        )}
                                    </LanguageRow>
                                ))}
                            </LanguageBlock>
                        </div>
                    )}
                </LeftSidebar>

                {/* ── Right main column ── */}
                <RightMain>
                    {/* Cover Letter mode: render children only */}
                    {isCoverLetter && (
                        <Typography
                            variant="body1"
                            sx={{ lineHeight: 1.8, fontSize: '0.875rem', whiteSpace: 'pre-wrap' }}
                        >
                            {children}
                        </Typography>
                    )}

                    {/* About Me — hidden in cover letter mode */}
                    {!isCoverLetter && summary && (
                        <div>
                            <SectionHeading title="About Me" />
                            <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                                {summary}
                            </Typography>
                        </div>
                    )}

                    {/* Experience — hidden in cover letter mode */}
                    {!isCoverLetter && experience.length > 0 && (
                        <div>
                            <SectionHeading title="Experience" />
                            <SectionContentLarge>
                                {experience.map((exp, index) => (
                                    // Each experience entry is a plain div since it has no CSS of its own
                                    <div key={index}>
                                        <EntryHeader>
                                            <Typography variant="body1" sx={{ fontWeight: 700, color: 'text.primary' }}>
                                                {exp.title}
                                            </Typography>
                                            <DateBadge>
                                                {exp.startDate} – {exp.endDate ?? 'Present'}
                                            </DateBadge>
                                        </EntryHeader>
                                        <Typography
                                            variant="body2"
                                            sx={{ mb: 0.5, color: '#1565c0', fontWeight: 600 }}
                                        >
                                            {exp.company}
                                            {exp.location && ` · ${exp.location}`}
                                        </Typography>
                                        {exp.bullets && (
                                            <BulletList>
                                                {exp.bullets.map((bullet, bIndex) => (
                                                    <BulletItem key={bIndex}>
                                                        <BulletDot />
                                                        <Typography variant="body2" sx={{ lineHeight: 1.6 }}>
                                                            {bullet}
                                                        </Typography>
                                                    </BulletItem>
                                                ))}
                                            </BulletList>
                                        )}
                                    </div>
                                ))}
                            </SectionContentLarge>
                        </div>
                    )}

                    {/* Education — hidden in cover letter mode */}
                    {!isCoverLetter && education.length > 0 && (
                        <div>
                            <SectionHeading title="Education" />
                            <SectionContentSmall>
                                {education.map((edu, index) => (
                                    <div key={index}>
                                        <EntryHeader>
                                            <Typography variant="body1" sx={{ fontWeight: 700 }}>
                                                {edu.degree}
                                            </Typography>
                                            <DateBadge>{edu.graduationDate}</DateBadge>
                                        </EntryHeader>
                                        <Typography
                                            variant="body2"
                                            sx={{ color: '#1565c0', fontWeight: 600 }}
                                        >
                                            {edu.institution}
                                            {edu.location && ` · ${edu.location}`}
                                        </Typography>
                                        {edu.description && (
                                            <Typography variant="body2" sx={{ mt: 0.5 }}>
                                                {edu.description}
                                            </Typography>
                                        )}
                                    </div>
                                ))}
                            </SectionContentSmall>
                        </div>
                    )}

                    {/* References — hidden in cover letter mode */}
                    {!isCoverLetter && (
                        <div>
                            <SectionHeading title="References" />
                            {references.length === 0 || references.every((ref) => !ref.name) ? (
                                            <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                                    Available upon request.
                                </Typography>
                            ) : (
                                <ReferenceBlock>
                                    {references
                                        .filter((ref) => ref.name)
                                        .map((ref, index) => (
                                            <div key={index}>
                                                <Typography variant="body2" sx={{ fontWeight: 700, color: '#1565c0' }}>
                                                    {ref.name}
                                                </Typography>
                                                {(ref.title || ref.company) && (
                                                    <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                                                        {[ref.title, ref.company].filter(Boolean).join(' · ')}
                                                    </Typography>
                                                )}
                                                {ref.email && <Typography variant="body2">{ref.email}</Typography>}
                                                {ref.phone && <Typography variant="body2">{ref.phone}</Typography>}
                                            </div>
                                        ))}
                                </ReferenceBlock>
                            )}
                        </div>
                    )}
                </RightMain>
            </BodyColumns>
        </ResumeRoot>
    );
});

export const standardResume = prototypeComponent(StandardResume, {
    // Use Tina Retails profile as the default for preview/standalone usage
    profile: ResumeTinaRetails,
});

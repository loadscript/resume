import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Chip from '@mui/material/Chip';
import { prototypeComponent } from '@presource/react';
import {
    ResumeEducation,
    ResumeExperience,
    ResumeJaneDoeSoftwareEngineer,
    ResumeLanguage,
    ResumeReference,
    ResumeSkill,
    StandardResumeProfile
} from '../profile/standard';

export type SimplisticResumeProps = {
    profile: StandardResumeProfile;
};

const ACCENT = '#2563EB'; // blue-600

// Thin left-border section heading
const SectionHeading = ({ title }: { title: string }) => (
    <Box
        sx={{
            borderLeft: `3px solid ${ACCENT}`,
            pl: 1.5,
            mb: 1.5
        }}
    >
        <Typography variant="overline" sx={{ fontWeight: 'bold', letterSpacing: 2, fontSize: '0.68rem', color: ACCENT }}>
            {title}
        </Typography>
    </Box>
);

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

// Experience entry
const ExperienceEntry = ({ exp }: { exp: ResumeExperience }) => (
    <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                {exp.title}
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {exp.startDate} – {exp.endDate ?? 'Present'}
            </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary', mb: 0.5 }}>
            {exp.company}
            {exp.location && ` · ${exp.location}`}
        </Typography>
        {exp.bullets && (
            <Box component="ul" sx={{ m: 0, pl: 2 }}>
                {exp.bullets.map((b, i) => (
                    <Typography component="li" variant="body2" key={i} sx={{ lineHeight: 1.7 }}>
                        {b}
                    </Typography>
                ))}
            </Box>
        )}
    </Box>
);

// Education entry
const EducationEntry = ({ edu }: { edu: ResumeEducation }) => (
    <Box sx={{ mb: 1.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold' }}>
                {edu.degree}
            </Typography>
            {edu.graduationDate && (
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                    {edu.graduationDate}
                </Typography>
            )}
        </Box>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
            {edu.institution}
            {edu.location && ` · ${edu.location}`}
        </Typography>
        {edu.description && (
            <Typography variant="body2" sx={{ mt: 0.5 }}>
                {edu.description}
            </Typography>
        )}
    </Box>
);

// Skills row
const SkillRow = ({ skill }: { skill: ResumeSkill }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
        <Typography variant="body2">{skill.label}</Typography>
        {skill.level && SKILL_LEVEL_LABELS[skill.level] && (
            <Chip
                label={SKILL_LEVEL_LABELS[skill.level]}
                size="small"
                sx={{ fontSize: '0.62rem', height: 18, bgcolor: `${ACCENT}18`, color: ACCENT }}
            />
        )}
    </Box>
);

// Language row
const LanguageRow = ({ lang }: { lang: ResumeLanguage }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
        <Typography variant="body2">{lang.language}</Typography>
        {lang.level && LANGUAGE_LEVEL_LABELS[lang.level] && (
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                {LANGUAGE_LEVEL_LABELS[lang.level]}
            </Typography>
        )}
    </Box>
);

// Reference entry
const ReferenceEntry = ({ reference }: { reference: ResumeReference }) => (
    <Box sx={{ mb: 1.5 }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
            {reference.name}
        </Typography>
        {(reference.title || reference.company) && (
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                {[reference.title, reference.company].filter(Boolean).join(' · ')}
            </Typography>
        )}
        {reference.email && <Typography variant="body2">{reference.email}</Typography>}
        {reference.phone && <Typography variant="body2">{reference.phone}</Typography>}
    </Box>
);

// Simplistic Resume
export const SimplisticResume = React.memo((props: SimplisticResumeProps) => {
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
        references = []
    } = props.profile;

    return (
        <Box
            sx={{
                width: '210mm',
                minHeight: '297mm',
                boxSizing: 'border-box',
                px: 5,
                py: 4,
                display: 'flex',
                flexDirection: 'column',
                gap: 3,
                bgcolor: 'common.white',
                fontFamily: 'Inter, sans-serif'
            }}
        >
            {/* ── Header ── */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5 }}>
                {photo && (
                    <Box
                        component="img"
                        src={photo}
                        alt={name}
                        sx={{
                            width: 72,
                            height: 72,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            flexShrink: 0,
                            border: `2px solid ${ACCENT}`
                        }}
                    />
                )}
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.1, color: 'grey.900' }}>
                        {name}
                    </Typography>
                    {position && (
                        <Typography variant="subtitle2" sx={{ color: ACCENT, mt: 0.25 }}>
                            {position}
                        </Typography>
                    )}
                </Box>
                {/* Contact cluster aligned right */}
                <Box sx={{ textAlign: 'right' }}>
                    {phone && <Typography variant="body2">{phone}</Typography>}
                    {email && <Typography variant="body2">{email}</Typography>}
                    {website && (
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {website}
                        </Typography>
                    )}
                    {address && (
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            {address}
                        </Typography>
                    )}
                </Box>
            </Box>

            {/* ── Summary ── */}
            {summary && (
                <Box>
                    <SectionHeading title="About Me" />
                    <Typography variant="body2" sx={{ lineHeight: 1.75, color: 'grey.700' }}>
                        {summary}
                    </Typography>
                </Box>
            )}

            {/* ── Experience ── */}
            {experience.length > 0 && (
                <Box>
                    <SectionHeading title="Experience" />
                    {experience.map((exp, i) => (
                        <ExperienceEntry key={i} exp={exp} />
                    ))}
                </Box>
            )}

            {/* ── Education ── */}
            {education.length > 0 && (
                <Box>
                    <SectionHeading title="Education" />
                    {education.map((edu, i) => (
                        <EducationEntry key={i} edu={edu} />
                    ))}
                </Box>
            )}

            {/* ── Skills & Languages side by side ── */}
            {(skills.length > 0 || languages.length > 0) && (
                <Box sx={{ display: 'flex', gap: 4 }}>
                    {skills.length > 0 && (
                        <Box sx={{ flex: 1 }}>
                            <SectionHeading title="Skills" />
                            {skills.map((s, i) => (
                                <SkillRow key={i} skill={s} />
                            ))}
                        </Box>
                    )}
                    {languages.length > 0 && (
                        <Box sx={{ flex: 1 }}>
                            <SectionHeading title="Languages" />
                            {languages.map((l, i) => (
                                <LanguageRow key={i} lang={l} />
                            ))}
                        </Box>
                    )}
                </Box>
            )}

            {/* ── References ── */}
            {references.length > 0 && (
                <Box>
                    <SectionHeading title="References" />
                    {references[0]?.available ? (
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                            Available upon request.
                        </Typography>
                    ) : (
                        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 3 }}>
                            {references.map((ref, i) => (
                                <ReferenceEntry key={i} reference={ref} />
                            ))}
                        </Box>
                    )}
                </Box>
            )}
        </Box>
    );
});

export const simplicticResume = prototypeComponent(SimplisticResume, {
    profile: ResumeJaneDoeSoftwareEngineer
});

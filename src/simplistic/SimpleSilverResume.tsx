import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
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

export type SimpleSilverResumeProps = {
    profile: StandardResumeProfile;
};

const SILVER = '#A0A0A0';
const SILVER_LIGHT = '#E8E8E8';
const SILVER_DARK = '#6B6B6B';

// Section heading with a silver left border
const SectionHeading = ({ title }: { title: string }) => (
    <Box sx={{ borderLeft: `3px solid ${SILVER}`, pl: 1.5, mb: 1.5 }}>
        <Typography
            variant="overline"
            sx={{ letterSpacing: 2, fontSize: '0.68rem', color: SILVER_DARK, fontWeight: 'bold' }}
        >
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

const ExperienceEntry = ({ exp }: { exp: ResumeExperience }) => (
    <Box sx={{ mb: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'grey.900' }}>
                {exp.title}
            </Typography>
            <Typography variant="caption" sx={{ color: SILVER_DARK }}>
                {exp.startDate} – {exp.endDate ?? 'Present'}
            </Typography>
        </Box>
        <Typography variant="body2" sx={{ color: SILVER_DARK, mb: 0.5 }}>
            {exp.company}
            {exp.location && ` · ${exp.location}`}
        </Typography>
        {exp.bullets && (
            <Box component="ul" sx={{ m: 0, pl: 2 }}>
                {exp.bullets.map((b, i) => (
                    <Typography component="li" variant="body2" key={i} sx={{ lineHeight: 1.7, color: 'grey.800' }}>
                        {b}
                    </Typography>
                ))}
            </Box>
        )}
    </Box>
);

const EducationEntry = ({ edu }: { edu: ResumeEducation }) => (
    <Box sx={{ mb: 1.5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap' }}>
            <Typography variant="body1" sx={{ fontWeight: 'bold', color: 'grey.900' }}>
                {edu.degree}
            </Typography>
            {edu.graduationDate && (
                <Typography variant="caption" sx={{ color: SILVER_DARK }}>
                    {edu.graduationDate}
                </Typography>
            )}
        </Box>
        <Typography variant="body2" sx={{ color: SILVER_DARK }}>
            {edu.institution}
            {edu.location && ` · ${edu.location}`}
        </Typography>
        {edu.description && (
            <Typography variant="body2" sx={{ mt: 0.5, color: 'grey.800' }}>
                {edu.description}
            </Typography>
        )}
    </Box>
);

const SkillRow = ({ skill }: { skill: ResumeSkill }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
        <Typography variant="body2" sx={{ color: 'grey.800' }}>
            {skill.label}
        </Typography>
        {skill.level && SKILL_LEVEL_LABELS[skill.level] && (
            <Chip
                label={SKILL_LEVEL_LABELS[skill.level]}
                size="small"
                sx={{ fontSize: '0.62rem', height: 18, bgcolor: SILVER_LIGHT, color: SILVER_DARK }}
            />
        )}
    </Box>
);

const LanguageRow = ({ lang }: { lang: ResumeLanguage }) => (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
        <Typography variant="body2" sx={{ color: 'grey.800' }}>
            {lang.language}
        </Typography>
        {lang.level && LANGUAGE_LEVEL_LABELS[lang.level] && (
            <Typography variant="caption" sx={{ color: SILVER_DARK }}>
                {LANGUAGE_LEVEL_LABELS[lang.level]}
            </Typography>
        )}
    </Box>
);

const ReferenceEntry = ({ reference }: { reference: ResumeReference }) => (
    <Box sx={{ mb: 1.5 }}>
        <Typography variant="body2" sx={{ fontWeight: 'bold', color: 'grey.900' }}>
            {reference.name}
        </Typography>
        {(reference.title || reference.company) && (
            <Typography variant="body2" sx={{ color: SILVER_DARK }}>
                {[reference.title, reference.company].filter(Boolean).join(' · ')}
            </Typography>
        )}
        {reference.email && (
            <Typography variant="body2" sx={{ color: 'grey.800' }}>
                {reference.email}
            </Typography>
        )}
        {reference.phone && (
            <Typography variant="body2" sx={{ color: 'grey.800' }}>
                {reference.phone}
            </Typography>
        )}
    </Box>
);

export const SimpleSilverResume = React.memo((props: SimpleSilverResumeProps) => {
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
                display: 'flex',
                flexDirection: 'column',
                bgcolor: 'common.white',
                fontFamily: 'Inter, sans-serif'
            }}
        >
            {/* ── Header ── */}
            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2.5,
                    px: 4,
                    py: 3,
                    bgcolor: SILVER_LIGHT,
                    borderBottom: `3px solid ${SILVER}`
                }}
            >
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
                            border: `2px solid ${SILVER}`
                        }}
                    />
                )}
                <Box sx={{ flex: 1 }}>
                    <Typography variant="h4" sx={{ fontWeight: 700, lineHeight: 1.1, color: 'grey.900' }}>
                        {name}
                    </Typography>
                    {position && (
                        <Typography variant="subtitle2" sx={{ color: SILVER_DARK, mt: 0.25 }}>
                            {position}
                        </Typography>
                    )}
                </Box>
                {/* Contact cluster aligned right */}
                <Box sx={{ textAlign: 'right' }}>
                    {phone && (
                        <Typography variant="body2" sx={{ color: 'grey.800' }}>
                            {phone}
                        </Typography>
                    )}
                    {email && (
                        <Typography variant="body2" sx={{ color: 'grey.800' }}>
                            {email}
                        </Typography>
                    )}
                    {website && (
                        <Typography variant="body2" sx={{ color: SILVER_DARK }}>
                            {website}
                        </Typography>
                    )}
                    {address && (
                        <Typography variant="body2" sx={{ color: SILVER_DARK }}>
                            {address}
                        </Typography>
                    )}
                </Box>
            </Box>

            {/* ── Two-column body ── */}
            <Box sx={{ display: 'flex', flex: 1 }}>
                {/* ── Left column ── */}
                <Box
                    sx={{
                        width: '38%',
                        flexShrink: 0,
                        px: 3,
                        py: 3,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2.5
                    }}
                >
                    {/* Summary */}
                    {summary && (
                        <Box>
                            <SectionHeading title="About Me" />
                            <Typography variant="body2" sx={{ lineHeight: 1.75, color: 'grey.700' }}>
                                {summary}
                            </Typography>
                        </Box>
                    )}

                    {/* Skills */}
                    {skills.length > 0 && (
                        <Box>
                            <SectionHeading title="Skills" />
                            {skills.map((s, i) => (
                                <SkillRow key={i} skill={s} />
                            ))}
                        </Box>
                    )}

                    {/* Languages */}
                    {languages.length > 0 && (
                        <Box>
                            <SectionHeading title="Languages" />
                            {languages.map((l, i) => (
                                <LanguageRow key={i} lang={l} />
                            ))}
                        </Box>
                    )}
                </Box>

                {/* ── Vertical Divider ── */}
                <Divider orientation="vertical" flexItem sx={{ borderColor: SILVER }} />

                {/* ── Right column ── */}
                <Box
                    sx={{
                        flex: 1,
                        px: 3,
                        py: 3,
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 2.5
                    }}
                >
                    {/* Experience */}
                    {experience.length > 0 && (
                        <Box>
                            <SectionHeading title="Experience" />
                            {experience.map((exp, i) => (
                                <ExperienceEntry key={i} exp={exp} />
                            ))}
                        </Box>
                    )}

                    {/* Education */}
                    {education.length > 0 && (
                        <Box>
                            <SectionHeading title="Education" />
                            {education.map((edu, i) => (
                                <EducationEntry key={i} edu={edu} />
                            ))}
                        </Box>
                    )}

                    {/* References */}
                    {references.length > 0 && (
                        <Box>
                            <SectionHeading title="References" />
                            {references[0]?.available ? (
                                <Typography variant="body2" sx={{ color: SILVER_DARK }}>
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
            </Box>
        </Box>
    );
});

export const simpleSilverResume = prototypeComponent(SimpleSilverResume, {
    profile: ResumeJaneDoeSoftwareEngineer
});

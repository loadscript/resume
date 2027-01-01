import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
// Inline SVG glyphs (currentColor) from the workspace icon package
import { PhoneIcon, MailIcon, MapPinIcon, GlobeIcon } from '@rightless/icons';
import { prototypeComponent } from '@presource/react';
import { ResumeJaneDoeSoftwareEngineer } from '../profile/standard';
import { StandardResumeProps } from '../StandardResume';

// ─── Theme Constants ──────────────────────────────────────────────────────────

const COBALT = '#1a2a4a'; // Deep cobalt navy – sidebar & header accent
const STEEL = '#2e4872'; // Mid-tone cobalt for decorative elements
const SILVER = '#c8d4e8'; // Soft silver for sidebar text
const OFFWHITE = '#f5f7fa'; // Near-white page background
const RULE = '#dde3ef'; // Subtle horizontal rule colour

// ─── Internal helpers ─────────────────────────────────────────────────────────

/** Five-segment bar skill indicator */
const SkillBar: React.FC<{ level: number }> = ({ level }) => (
    <Box sx={{ display: 'flex', gap: '3px', mt: 0.25 }}>
        {Array.from({ length: 5 }).map((_, i) => (
            <Box
                key={i}
                sx={{
                    flex: 1,
                    height: 5,
                    borderRadius: '2px',
                    bgcolor: i < level ? SILVER : 'rgba(255,255,255,0.15)'
                }}
            />
        ))}
    </Box>
);

/** Right-column bold section heading with geometric diamond marker */
const RightHeading: React.FC<{ title: string }> = ({ title }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5, mt: 0.5 }}>
        <Box
            sx={{
                width: 9,
                height: 9,
                bgcolor: COBALT,
                transform: 'rotate(45deg)',
                mr: 1.25,
                flexShrink: 0
            }}
        />
        <Typography
            sx={{
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 1.8,
                fontSize: '0.72rem',
                color: COBALT
            }}
        >
            {title}
        </Typography>
        <Box sx={{ flex: 1, height: '1px', bgcolor: RULE, ml: 1.5 }} />
    </Box>
);

/** Left sidebar section pill label */
const SideLabel: React.FC<{ title: string }> = ({ title }) => (
    <Box sx={{ mb: 1 }}>
        <Typography
            sx={{
                fontSize: '0.65rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: 2,
                color: SILVER,
                borderBottom: `1px solid rgba(255,255,255,0.15)`,
                pb: 0.5
            }}
        >
            {title}
        </Typography>
    </Box>
);

/** Icon + text row used in sidebar */
const SideRow: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
    <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 0.75 }}>
        <Box sx={{ color: SILVER, opacity: 0.7, flexShrink: 0, mt: '1px' }}>{icon}</Box>
        <Typography sx={{ fontSize: '0.72rem', color: SILVER, lineHeight: 1.4 }}>{text}</Typography>
    </Box>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const CobaltEdgeResume = React.memo((props: StandardResumeProps) => {
    const LANG_LABELS: Record<number, string> = {
        1: 'Basic',
        2: 'Intermediate',
        3: 'Fluent',
        4: 'Advanced',
        5: 'Native'
    };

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
                display: 'flex',
                width: '210mm',
                minHeight: '297mm',
                bgcolor: OFFWHITE,
                fontFamily: '"Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
                overflow: 'hidden',
                boxShadow: '0 4px 32px rgba(0,0,0,0.18)'
            }}
        >
            {/* ════════════════ LEFT SIDEBAR ════════════════ */}
            <Box
                sx={{
                    width: '34%',
                    flexShrink: 0,
                    bgcolor: COBALT,
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden'
                }}
            >
                {/* Decorative top-right triangle */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: 0,
                        height: 0,
                        borderStyle: 'solid',
                        borderWidth: '0 90px 90px 0',
                        borderColor: `transparent ${STEEL} transparent transparent`
                    }}
                />

                {/* Decorative bottom-left triangle */}
                <Box
                    sx={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: 0,
                        height: 0,
                        borderStyle: 'solid',
                        borderWidth: '60px 0 0 60px',
                        borderColor: `transparent transparent transparent ${STEEL}`
                    }}
                />

                {/* ── Profile photo + name ── */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        pt: 5,
                        pb: 2.5,
                        px: 2,
                        zIndex: 1
                    }}
                >
                    {/* Circular photo with silver ring */}
                    <Box
                        sx={{
                            width: 100,
                            height: 100,
                            borderRadius: '50%',
                            border: `4px solid ${SILVER}`,
                            overflow: 'hidden',
                            bgcolor: STEEL,
                            mb: 1.5,
                            flexShrink: 0
                        }}
                    >
                        {photo ? (
                            <Box
                                component="img"
                                src={photo}
                                alt={name}
                                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            />
                        ) : (
                            <Box
                                sx={{
                                    width: '100%',
                                    height: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: SILVER,
                                    fontSize: '2.5rem',
                                    fontWeight: 700
                                }}
                            >
                                {name.charAt(0).toUpperCase()}
                            </Box>
                        )}
                    </Box>

                    {/* Name & title centred under photo */}
                    <Typography
                        sx={{
                            color: '#ffffff',
                            fontWeight: 800,
                            fontSize: '1.15rem',
                            textAlign: 'center',
                            lineHeight: 1.2,
                            textTransform: 'uppercase',
                            letterSpacing: 0.8
                        }}
                    >
                        {name}
                    </Typography>
                    {position && (
                        <Typography
                            sx={{
                                color: SILVER,
                                fontSize: '0.72rem',
                                textAlign: 'center',
                                mt: 0.5,
                                letterSpacing: 1,
                                textTransform: 'uppercase'
                            }}
                        >
                            {position}
                        </Typography>
                    )}

                    {/* Short cobalt rule */}
                    <Box sx={{ width: 40, height: 2, bgcolor: SILVER, mt: 1.5, opacity: 0.4 }} />
                </Box>

                {/* ── Sidebar content ── */}
                <Box sx={{ px: 2.5, pb: 4, flex: 1, zIndex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
                    {/* CONTACT */}
                    <Box>
                        <SideLabel title="Contact" />
                        {phone && <SideRow icon={<PhoneIcon size={13} />} text={phone} />}
                        {email && <SideRow icon={<MailIcon size={13} />} text={email} />}
                        {website && <SideRow icon={<GlobeIcon size={13} />} text={website} />}
                        {address && <SideRow icon={<MapPinIcon size={13} />} text={address} />}
                    </Box>

                    {/* EDUCATION */}
                    {education.length > 0 && (
                        <Box>
                            <SideLabel title="Education" />
                            {education.map((edu, i) => (
                                <Box key={i} sx={{ mb: 1.5 }}>
                                    <Typography
                                        sx={{ color: '#fff', fontSize: '0.75rem', fontWeight: 700, lineHeight: 1.3 }}
                                    >
                                        {edu.degree}
                                    </Typography>
                                    <Typography sx={{ color: SILVER, fontSize: '0.7rem' }}>
                                        {edu.institution}
                                    </Typography>
                                    {edu.graduationDate && (
                                        <Typography sx={{ color: SILVER, fontSize: '0.65rem', opacity: 0.7 }}>
                                            {edu.graduationDate}
                                        </Typography>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    )}

                    {/* SKILLS */}
                    {skills.length > 0 && (
                        <Box>
                            <SideLabel title="Expertise" />
                            {skills.map((skill, i) => (
                                <Box key={i} sx={{ mb: 1 }}>
                                    <Typography sx={{ color: SILVER, fontSize: '0.72rem' }}>{skill.label}</Typography>
                                    {skill.level !== undefined && <SkillBar level={skill.level} />}
                                </Box>
                            ))}
                        </Box>
                    )}

                    {/* LANGUAGES */}
                    {languages.length > 0 && (
                        <Box>
                            <SideLabel title="Language" />
                            {languages.map((lang, i) => (
                                <Box key={i} sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                                    <Typography sx={{ color: SILVER, fontSize: '0.72rem' }}>{lang.language}</Typography>
                                    {lang.level && (
                                        <Typography sx={{ color: SILVER, fontSize: '0.65rem', opacity: 0.7 }}>
                                            {LANG_LABELS[lang.level] ?? ''}
                                        </Typography>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    )}
                </Box>
            </Box>

            {/* ════════════════ RIGHT MAIN CONTENT ════════════════ */}
            <Box sx={{ flex: 1, px: 3, py: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                {/* ── Profile summary ── */}
                {summary && (
                    <Box>
                        <RightHeading title="Profile" />
                        <Typography sx={{ fontSize: '0.8rem', color: '#444', lineHeight: 1.65 }}>{summary}</Typography>
                    </Box>
                )}

                {/* ── Work Experience ── */}
                {experience.length > 0 && (
                    <Box>
                        <RightHeading title="Work Experience" />
                        {experience.map((exp, i) => (
                            <Box key={i} sx={{ mb: 1.75 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                                    <Typography sx={{ fontSize: '0.82rem', fontWeight: 700, color: COBALT }}>
                                        {exp.company}
                                    </Typography>
                                    <Typography sx={{ fontSize: '0.68rem', color: '#888' }}>
                                        {exp.startDate}
                                        {exp.endDate ? ` – ${exp.endDate}` : ' – Present'}
                                    </Typography>
                                </Box>
                                <Typography sx={{ fontSize: '0.75rem', color: STEEL, fontStyle: 'italic', mb: 0.5 }}>
                                    {exp.title}
                                </Typography>
                                {exp.description && (
                                    <Typography sx={{ fontSize: '0.75rem', color: '#555', mb: 0.5 }}>
                                        {exp.description}
                                    </Typography>
                                )}
                                {exp.bullets && exp.bullets.length > 0 && (
                                    <Box component="ul" sx={{ m: 0, pl: 2, listStyleType: 'disc' }}>
                                        {exp.bullets.map((b, bi) => (
                                            <Typography
                                                key={bi}
                                                component="li"
                                                sx={{ fontSize: '0.73rem', color: '#555', mb: 0.25 }}
                                            >
                                                {b}
                                            </Typography>
                                        ))}
                                    </Box>
                                )}
                            </Box>
                        ))}
                    </Box>
                )}

                {/* ── References ── */}
                {references.length > 0 && (
                    <Box>
                        <RightHeading title="References" />
                        {references.map((ref, i) => {
                            if (ref.available) {
                                return (
                                    <Typography
                                        key={i}
                                        sx={{ fontSize: '0.78rem', color: '#555', fontStyle: 'italic' }}
                                    >
                                        References available upon request
                                    </Typography>
                                );
                            }
                            return (
                                <Box key={i} sx={{ mb: 1.5 }}>
                                    <Typography sx={{ fontSize: '0.8rem', fontWeight: 700, color: COBALT }}>
                                        {ref.name}
                                    </Typography>
                                    {ref.title && (
                                        <Typography sx={{ fontSize: '0.72rem', color: STEEL }}>
                                            {ref.title}
                                            {ref.company ? ` / ${ref.company}` : ''}
                                        </Typography>
                                    )}
                                    {ref.phone && (
                                        <Typography sx={{ fontSize: '0.72rem', color: '#555' }}>
                                            <strong>Phone:</strong> {ref.phone}
                                        </Typography>
                                    )}
                                    {ref.email && (
                                        <Typography sx={{ fontSize: '0.72rem', color: '#555' }}>
                                            <strong>Email:</strong> {ref.email}
                                        </Typography>
                                    )}
                                </Box>
                            );
                        })}
                    </Box>
                )}
            </Box>
        </Box>
    );
});

export const cobaltEdgeResume = prototypeComponent(CobaltEdgeResume, {
    profile: ResumeJaneDoeSoftwareEngineer
});

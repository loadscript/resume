import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
// Inline SVG glyphs (currentColor) from the workspace icon package
import { GlobeIcon, PhoneIcon, MailIcon, MapPinIcon, FacebookIcon, TwitterIcon, InstagramIcon } from '@rightless/icons';
import { prototypeComponent } from '@presource/react';
import { ResumeJaneDoeSoftwareEngineer } from '../profile/standard';
import { StandardResumeProps } from '../StandardResume';

// ─── Internal helpers ─────────────────────────────────────────────────────────

const NAVY = '#2d3e55';
const ROSE = '#be3b5a';
const LIGHT_BG = '#f2f2f2';
const SECTION_HEADER_COLOR = NAVY;
const DOTTED_BORDER = `2px dotted ${ROSE}`;

/** 5-dot skill indicator */
const SkillDots: React.FC<{ level: number }> = ({ level }) => (
    <Box sx={{ display: 'flex', gap: '4px', ml: 1 }}>
        {Array.from({ length: 5 }).map((_, i) => (
            <Box
                key={i}
                sx={{
                    width: 14,
                    height: 14,
                    borderRadius: '2px',
                    backgroundColor: i < level ? ROSE : '#ccc'
                }}
            />
        ))}
    </Box>
);

/** Dotted divider used between left column sections */
const SidebarDivider: React.FC = () => <Box sx={{ borderTop: DOTTED_BORDER, my: 2, opacity: 0.5 }} />;

/** Section header used in the right column */
const RightSectionHeader: React.FC<{ title: string }> = ({ title }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1.5 }}>
        <Box
            sx={{
                width: 8,
                height: 8,
                bgcolor: ROSE,
                transform: 'rotate(45deg)',
                mr: 1.5,
                flexShrink: 0
            }}
        />
        <Typography
            variant="h6"
            sx={{
                fontWeight: 800,
                textTransform: 'uppercase',
                color: SECTION_HEADER_COLOR,
                letterSpacing: 1.5,
                fontSize: '0.9rem'
            }}
        >
            {title}
        </Typography>
        {/* Dotted line extending to the right */}
        <Box sx={{ flex: 1, borderTop: DOTTED_BORDER, ml: 2, opacity: 0.5 }} />
    </Box>
);

/** Left column accent label (e.g. "CONTACT", "FOLLOW ME") */
const SidebarSectionHeader: React.FC<{ title: string }> = ({ title }) => (
    <Box
        sx={{
            bgcolor: ROSE,
            px: 2,
            py: 0.5,
            mb: 1.5,
            display: 'inline-block'
        }}
    >
        <Typography
            sx={{
                color: '#fff',
                fontWeight: 700,
                fontSize: '0.75rem',
                textTransform: 'uppercase',
                letterSpacing: 1.5
            }}
        >
            {title}
        </Typography>
    </Box>
);

/** A single contact row with a small icon placeholder and text */
const ContactRow: React.FC<{ icon: React.ReactNode; text: string }> = ({ icon, text }) => (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75 }}>
        <Box sx={{ color: '#a0b4c8', fontSize: '1rem', flexShrink: 0 }}>{icon}</Box>
        <Typography sx={{ color: '#c8d8e8', fontSize: '0.8rem' }}>{text}</Typography>
    </Box>
);

// ─── Main Component ───────────────────────────────────────────────────────────

export const StreamResume = React.memo((props: StandardResumeProps) => {
    const {
        name,
        position = '',
        photo,
        phone,
        email,
        website,
        address,
        socialLinks = [],
        hobbies = [],
        experience = [],
        education = [],
        skills = []
    } = props.profile;

    return (
        <Box
            sx={{
                display: 'flex',
                width: '100%',
                height: '297mm',
                minHeight: '297mm',
                fontFamily: '"Segoe UI", Roboto, Arial, sans-serif',
                bgcolor: LIGHT_BG,
                overflow: 'hidden'
            }}
        >
            {/* ── LEFT SIDEBAR ── */}
            <Box
                sx={{
                    width: '36%',
                    minWidth: '200px',
                    bgcolor: NAVY,
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                    overflow: 'hidden',
                    flexShrink: 0
                }}
            >
                {/* Diagonal accent shape in top-right of sidebar */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        right: 0,
                        width: 0,
                        height: 0,
                        borderStyle: 'solid',
                        borderWidth: '0 110px 110px 0',
                        borderColor: `transparent #c0395a transparent transparent`
                    }}
                />
                {/* Diagonal accent shape in top-left (lighter) */}
                <Box
                    sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: 0,
                        height: 0,
                        borderStyle: 'solid',
                        borderWidth: '70px 70px 0 0',
                        borderColor: `rgba(255,255,255,0.05) transparent transparent transparent`
                    }}
                />

                {/* Profile area */}
                <Box
                    sx={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        pt: 5,
                        pb: 3,
                        px: 2,
                        zIndex: 1
                    }}
                >
                    {/* Circular photo */}
                    <Box
                        sx={{
                            width: 110,
                            height: 110,
                            borderRadius: '50%',
                            border: `4px solid ${ROSE}`,
                            overflow: 'hidden',
                            bgcolor: '#3a4f6a',
                            mb: 1.5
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
                                    color: '#8aaac8',
                                    fontSize: '2.5rem',
                                    fontWeight: 700
                                }}
                            >
                                {name.charAt(0).toUpperCase()}
                            </Box>
                        )}
                    </Box>
                </Box>

                {/* Content sections */}
                <Box sx={{ px: 2.5, pb: 3, flex: 1, overflowY: 'auto', zIndex: 1 }}>
                    {/* CONTACT */}
                    {(website || phone || email || address) && (
                        <Box sx={{ mb: 2 }}>
                            <SidebarSectionHeader title="Contact" />
                            {website && <ContactRow icon={<GlobeIcon size={16} />} text={website} />}
                            {phone && <ContactRow icon={<PhoneIcon size={16} />} text={phone} />}
                            {email && <ContactRow icon={<MailIcon size={16} />} text={email} />}
                            {address && <ContactRow icon={<MapPinIcon size={16} />} text={address} />}
                        </Box>
                    )}

                    {/* FOLLOW ME */}
                    {socialLinks.length > 0 && (
                        <>
                            <SidebarDivider />
                            <Box sx={{ mb: 2 }}>
                                <SidebarSectionHeader title="Follow Me" />
                                {socialLinks.map((link, i) => {
                                    const icons: Record<string, React.ReactNode> = {
                                        facebook: <FacebookIcon size={16} />,
                                        twitter: <TwitterIcon size={16} />,
                                        instagram: <InstagramIcon size={16} />
                                    };
                                    const icon = icons[link.platform.toLowerCase()] ?? (
                                        <GlobeIcon size={16} />
                                    );
                                    return <ContactRow key={i} icon={icon} text={link.url} />;
                                })}
                            </Box>
                        </>
                    )}

                    {/* HOBBIES */}
                    {hobbies.length > 0 && (
                        <>
                            <SidebarDivider />
                            <Box>
                                <SidebarSectionHeader title="Hobbies" />
                                {hobbies.map((hobby, i) => (
                                    <Box key={i} sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 0.75 }}>
                                        <Box sx={{ color: '#a0b4c8' }}>{hobby.icon}</Box>
                                        <Typography sx={{ color: '#c8d8e8', fontSize: '0.8rem' }}>
                                            {hobby.label}
                                        </Typography>
                                    </Box>
                                ))}
                            </Box>
                        </>
                    )}
                </Box>
            </Box>

            {/* ── RIGHT MAIN CONTENT ── */}
            <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                {/* Name banner */}
                <Box
                    sx={{
                        bgcolor: '#e8e8e8',
                        px: 4,
                        pt: 3,
                        pb: 2,
                        position: 'relative',
                        overflow: 'hidden'
                    }}
                >
                    {/* Top-right decorative triangle */}
                    <Box
                        sx={{
                            position: 'absolute',
                            top: 0,
                            right: 0,
                            width: 0,
                            height: 0,
                            borderStyle: 'solid',
                            borderWidth: '0 90px 90px 0',
                            borderColor: `transparent ${ROSE} transparent transparent`
                        }}
                    />
                    <Typography
                        variant="h4"
                        sx={{
                            fontWeight: 800,
                            textTransform: 'uppercase',
                            color: NAVY,
                            letterSpacing: 2,
                            lineHeight: 1.1
                        }}
                    >
                        {name}
                    </Typography>
                    <Typography
                        sx={{
                            color: '#7a8a9a',
                            fontSize: '0.9rem',
                            fontWeight: 400,
                            mt: 0.5
                        }}
                    >
                        {position}
                    </Typography>
                </Box>

                {/* Sections */}
                <Box sx={{ flex: 1, overflowY: 'auto', px: 4, py: 3 }}>
                    {/* EDUCATION */}
                    {education.length > 0 && (
                        <Box sx={{ mb: 3 }}>
                            <RightSectionHeader title="Education" />
                            {education.map((edu, i) => (
                                <Box key={i} sx={{ mb: 2 }}>
                                    <Typography
                                        sx={{
                                            fontWeight: 700,
                                            color: NAVY,
                                            fontSize: '0.85rem',
                                            textTransform: 'uppercase',
                                            letterSpacing: 0.5
                                        }}
                                    >
                                        {edu.institution}
                                    </Typography>
                                    <Typography sx={{ color: '#555', fontSize: '0.8rem', mt: 0.5 }}>
                                        {edu.degree}
                                    </Typography>
                                    {edu.description && (
                                        <Typography sx={{ color: '#777', fontSize: '0.78rem', mt: 0.5 }}>
                                            {edu.description}
                                        </Typography>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    )}

                    {/* WORK EXPERIENCE */}
                    {experience.length > 0 && (
                        <Box sx={{ mb: 3 }}>
                            <RightSectionHeader title="Work Experience" />
                            {experience.map((exp, i) => (
                                <Box key={i} sx={{ mb: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5 }}>
                                        <Typography
                                            sx={{
                                                color: '#999',
                                                fontSize: '0.72rem',
                                                whiteSpace: 'nowrap',
                                                flexShrink: 0
                                            }}
                                        >
                                            {exp.startDate} – {exp.endDate ?? 'Present'}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontWeight: 700,
                                                color: NAVY,
                                                fontSize: '0.85rem',
                                                textTransform: 'uppercase',
                                                letterSpacing: 0.5
                                            }}
                                        >
                                            {exp.company}
                                        </Typography>
                                    </Box>
                                    <Typography sx={{ color: '#555', fontSize: '0.8rem', mt: 0.25 }}>
                                        {exp.title}
                                    </Typography>
                                    {exp.description && (
                                        <Typography sx={{ color: '#777', fontSize: '0.78rem', mt: 0.5 }}>
                                            {exp.description}
                                        </Typography>
                                    )}
                                    {exp.bullets && exp.bullets.length > 0 && (
                                        <Box component="ul" sx={{ m: 0, mt: 0.5, pl: 2 }}>
                                            {exp.bullets.map((bullet, bIndex) => (
                                                <Typography
                                                    component="li"
                                                    key={bIndex}
                                                    sx={{ color: '#777', fontSize: '0.78rem', lineHeight: 1.6 }}
                                                >
                                                    {bullet}
                                                </Typography>
                                            ))}
                                        </Box>
                                    )}
                                </Box>
                            ))}
                        </Box>
                    )}

                    {/* SKILLS */}
                    {skills.length > 0 && (
                        <Box>
                            <RightSectionHeader title="Skills" />
                            {skills.map((skill, i) => (
                                <Box
                                    key={i}
                                    sx={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        mb: 1
                                    }}
                                >
                                    <SkillDots level={skill.level ?? 0} />
                                    <Typography
                                        sx={{
                                            color: NAVY,
                                            fontSize: '0.82rem',
                                            fontWeight: 600,
                                            textTransform: 'uppercase',
                                            letterSpacing: 0.5
                                        }}
                                    >
                                        {skill.label}
                                    </Typography>
                                </Box>
                            ))}
                        </Box>
                    )}
                </Box>
            </Box>
        </Box>
    );
});

// ─── Prototype ────────────────────────────────────────────────────────────────

export const streamResume = prototypeComponent(StreamResume, {
    profile: ResumeJaneDoeSoftwareEngineer
});

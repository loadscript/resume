import type React from 'react';
import { css } from '@emotion/react';
import { styledComponent } from '@presource/react';

// The root owns the viewport while the workspace keeps each panel independently scrollable.
export const DashboardRoot = styledComponent('div', {
    display: 'grid',
    gridTemplateRows: 'auto minmax(0, 1fr)',
    width: '100%',
    height: '100vh',
    minHeight: '100vh',
    overflow: 'hidden',
    background: '#f1f5f9',
    color: '#0f172a',
    fontFamily:
        'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
});

export const DashboardHeader = styledComponent('header', {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 24,
    minHeight: 76,
    boxSizing: 'border-box',
    padding: '14px 24px',
    background: '#0f172a',
    color: '#ffffff',
    borderBottom: '1px solid #334155',
    boxShadow: '0 4px 18px rgba(15, 23, 42, 0.18)',
    zIndex: 2
});

export const DashboardWorkspace = styledComponent('div', {
    display: 'grid',
    gridTemplateColumns: '288px minmax(0, 1fr) 400px',
    minWidth: 0,
    minHeight: 0,
    overflow: 'hidden'
});

export const TemplateRail = styledComponent('aside', {
    minWidth: 0,
    minHeight: 0,
    overflowY: 'auto',
    padding: '20px 16px',
    boxSizing: 'border-box',
    background: '#ffffff',
    borderRight: '1px solid #e2e8f0'
});

export const PreviewStage = styledComponent('main', {
    display: 'block',
    minWidth: 0,
    minHeight: 0,
    overflow: 'auto',
    padding: 32,
    boxSizing: 'border-box',
    background: '#cbd5e1'
});

// Auto margins center the sheet only when it fits; overflowing sheets start at the left edge.
// The sheet remains a real A4 surface on screen and becomes full-bleed when printed.
export const PreviewSheet = styledComponent('section', {
    flexShrink: 0,
    width: '210mm',
    minWidth: '210mm',
    minHeight: '297mm',
    margin: '0 auto',
    padding: 0,
    overflow: 'visible',
    background: '#ffffff',
    boxShadow: '0 18px 50px rgba(15, 23, 42, 0.24)'
});

export const EditorPanel = styledComponent('aside', {
    display: 'flex',
    flexDirection: 'column',
    gap: 16,
    minWidth: 0,
    minHeight: 0,
    overflowY: 'auto',
    padding: '20px',
    boxSizing: 'border-box',
    background: '#ffffff',
    borderLeft: '1px solid #e2e8f0'
});

export const HeaderTitle = styledComponent('h1', {
    margin: 0,
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 800,
    letterSpacing: '-0.02em'
});

export const HeaderSubtitle = styledComponent('p', {
    margin: '4px 0 0',
    color: '#94a3b8',
    fontSize: 12
});

export const HeaderSelection = styledComponent('p', {
    margin: '6px 0 0',
    color: '#cbd5e1',
    fontSize: 13,
    fontWeight: 600
});

export const PrintButton = styledComponent('button', {
    flexShrink: 0,
    padding: '11px 18px',
    border: '1px solid #38bdf8',
    borderRadius: 8,
    background: '#0284c7',
    color: '#ffffff',
    fontSize: 13,
    fontWeight: 700,
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(2, 132, 199, 0.28)'
}) as unknown as React.FC<React.ButtonHTMLAttributes<HTMLButtonElement>>;

export const RailHeading = styledComponent('h2', {
    margin: 0,
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 800
});

export const RailSummary = styledComponent('p', {
    margin: '5px 0 18px',
    color: '#64748b',
    fontSize: 12,
    lineHeight: 1.5
});

export type TemplateCardStyleProps = {
    active: boolean;
    accent: string;
};

// Active cards use the template accent for both their border and subtle elevation.
export const TemplateCard = styledComponent<TemplateCardStyleProps>('button', {
    display: 'block',
    width: '100%',
    marginBottom: 10,
    padding: '13px 14px',
    boxSizing: 'border-box',
    textAlign: 'left',
    borderRadius: 10,
    cursor: 'pointer',
    border: ({ active, accent }) =>
        `2px solid ${active ? accent : '#e2e8f0'}`,
    background: ({ active }) => (active ? '#f8fafc' : '#ffffff'),
    boxShadow: ({ active, accent }) =>
        active ? `0 5px 16px ${accent}24` : '0 1px 3px rgba(15, 23, 42, 0.06)',
    color: '#0f172a'
}) as unknown as React.FC<
    TemplateCardStyleProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>;

export const TemplateCardTop = styledComponent('span', {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12
});

export const TemplateName = styledComponent('span', {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: 800
});

export const AccentSwatch = styledComponent<{ accent: string }>('span', {
    display: 'inline-block',
    flexShrink: 0,
    width: 18,
    height: 18,
    borderRadius: '50%',
    border: '2px solid #ffffff',
    boxShadow: '0 0 0 1px #cbd5e1',
    background: ({ accent }) => accent
}) as unknown as React.FC<
    { accent: string } & React.HTMLAttributes<HTMLSpanElement>
>;

export const TemplateCategory = styledComponent('span', {
    display: 'block',
    marginTop: 7,
    color: '#64748b',
    fontSize: 10,
    fontWeight: 800,
    letterSpacing: '0.09em',
    textTransform: 'uppercase'
});

export const TemplateDescription = styledComponent('span', {
    display: 'block',
    marginTop: 6,
    color: '#475569',
    fontSize: 12,
    lineHeight: 1.5
});

export const EditorHeading = styledComponent('h2', {
    margin: 0,
    color: '#0f172a',
    fontSize: 16,
    fontWeight: 800
});

export const EditorDescription = styledComponent('p', {
    margin: 0,
    color: '#64748b',
    fontSize: 12,
    lineHeight: 1.55
});

export const EditorLabel = styledComponent('label', {
    display: 'block',
    marginBottom: 7,
    color: '#334155',
    fontSize: 12,
    fontWeight: 700
}) as unknown as React.FC<React.LabelHTMLAttributes<HTMLLabelElement>>;

export const EditorTextArea = styledComponent('textarea', {
    display: 'block',
    width: '100%',
    minHeight: 360,
    padding: 14,
    boxSizing: 'border-box',
    resize: 'vertical',
    overflow: 'auto',
    border: '1px solid #cbd5e1',
    borderRadius: 8,
    outline: 'none',
    background: '#f8fafc',
    color: '#0f172a',
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace',
    fontSize: 12,
    lineHeight: 1.55,
    tabSize: 2
}) as unknown as React.FC<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>
>;

export const SampleSelect = styledComponent('select', {
    display: 'block',
    width: '100%',
    minHeight: 40,
    padding: '8px 10px',
    boxSizing: 'border-box',
    border: '1px solid #cbd5e1',
    borderRadius: 8,
    background: '#ffffff',
    color: '#0f172a',
    fontSize: 13
}) as unknown as React.FC<React.SelectHTMLAttributes<HTMLSelectElement>>;

export type ActionButtonStyleProps = {
    emphasis: boolean;
    disabled?: boolean;
};

export const ActionButton = styledComponent<ActionButtonStyleProps>('button', {
    flex: 1,
    minHeight: 38,
    padding: '9px 12px',
    border: '1px solid #cbd5e1',
    borderRadius: 8,
    background: ({ emphasis }) => (emphasis ? '#0f172a' : '#ffffff'),
    color: ({ emphasis }) => (emphasis ? '#ffffff' : '#334155'),
    fontSize: 12,
    fontWeight: 700,
    cursor: 'pointer',
    opacity: ({ disabled }) => (disabled ? '0.5' : '1')
}) as unknown as React.FC<
    ActionButtonStyleProps & React.ButtonHTMLAttributes<HTMLButtonElement>
>;

export const EditorActions = styledComponent('div', {
    display: 'flex',
    gap: 10
});

export const ValidationStatus = styledComponent('div', {
    padding: '10px 12px',
    border: '1px solid #a7f3d0',
    borderRadius: 8,
    background: '#ecfdf5',
    color: '#047857',
    fontSize: 12,
    fontWeight: 700
});

export const ValidationAlert = styledComponent('div', {
    padding: '10px 12px',
    border: '1px solid #fecaca',
    borderRadius: 8,
    background: '#fef2f2',
    color: '#b91c1c',
    fontSize: 12,
    lineHeight: 1.5
});

export const ValidationIssues = styledComponent('ul', {
    margin: '8px 0 0',
    paddingLeft: 18
});

export const ClipboardError = styledComponent('p', {
    margin: 0,
    padding: '10px 12px',
    borderRadius: 8,
    background: '#fff7ed',
    color: '#c2410c',
    fontSize: 12,
    lineHeight: 1.5
});

// Global rules supply viewport breakpoints and stable print hooks without a CSS-file dependency.
// Higher-specificity screen selectors deterministically override Emotion's base component rules.
export const dashboardGlobalStyles = css`
    @page {
        size: A4;
        margin: 0;
    }

    @media screen and (max-width: 1279px) {
        /* Doubled class selectors outrank Emotion's base rules regardless of injection order. */
        .resume-dashboard.resume-dashboard {
            display: block;
            height: auto;
            overflow: visible;
        }

        .resume-dashboard .resume-dashboard__workspace {
            display: grid;
            grid-template-columns: 240px minmax(0, 1fr);
            grid-template-rows: minmax(640px, calc(100vh - 104px)) auto;
            overflow: visible;
        }

        .resume-dashboard .resume-dashboard__gallery {
            grid-column: 1;
            grid-row: 1;
            max-height: calc(100vh - 104px);
        }

        .resume-dashboard .resume-dashboard__stage {
            grid-column: 2;
            grid-row: 1;
        }

        .resume-dashboard .resume-dashboard__editor {
            grid-column: 1 / -1;
            grid-row: 2;
            height: auto;
            max-height: none;
            overflow-y: visible;
            border-top: 1px solid #e2e8f0;
            border-left: 0;
        }
    }

    @media screen and (max-width: 767px) {
        .resume-dashboard.resume-dashboard {
            display: block;
            height: auto;
            overflow: visible;
        }

        .resume-dashboard .resume-dashboard__header {
            flex-wrap: wrap;
            gap: 14px;
            padding: 16px;
        }

        .resume-dashboard .resume-dashboard__workspace {
            display: flex;
            flex-direction: column;
            width: 100%;
            overflow: visible;
        }

        .resume-dashboard .resume-dashboard__gallery {
            flex-shrink: 0;
            width: 100%;
            max-height: none;
            overflow-y: visible;
            border-right: 0;
            border-bottom: 1px solid #e2e8f0;
        }

        .resume-dashboard .resume-dashboard__stage {
            flex-shrink: 0;
            width: 100%;
            height: auto;
            min-height: 70vh;
            max-height: none;
            padding: 16px;
        }

        .resume-dashboard .resume-dashboard__editor {
            flex-shrink: 0;
            width: 100%;
            height: auto;
            max-height: none;
            overflow-y: visible;
            border-top: 1px solid #e2e8f0;
            border-left: 0;
        }
    }

    @media print {
        html,
        body,
        #root {
            width: 210mm !important;
            min-height: 297mm !important;
            margin: 0 !important;
            padding: 0 !important;
            background: #ffffff !important;
        }

        body,
        .resume-dashboard__sheet,
        .resume-dashboard__sheet * {
            print-color-adjust: exact !important;
            -webkit-print-color-adjust: exact !important;
        }

        .resume-dashboard {
            display: block !important;
            width: 210mm !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
            background: #ffffff !important;
        }

        .resume-dashboard [data-dashboard-chrome] {
            display: none !important;
        }

        .resume-dashboard__workspace {
            display: block !important;
            width: 210mm !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
        }

        .resume-dashboard [data-dashboard-stage] {
            display: block !important;
            width: 210mm !important;
            height: auto !important;
            min-height: 0 !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            background: #ffffff !important;
        }

        .resume-dashboard [data-dashboard-sheet] {
            display: block !important;
            width: 210mm !important;
            min-width: 210mm !important;
            min-height: 297mm !important;
            max-width: none !important;
            margin: 0 !important;
            padding: 0 !important;
            overflow: visible !important;
            box-shadow: none !important;
        }
    }
`;

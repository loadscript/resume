import type React from 'react';
import { RESUME_TEMPLATES } from '../registry';
import {
    AccentSwatch,
    RailHeading,
    RailSummary,
    TemplateCard,
    TemplateCardTop,
    TemplateCategory,
    TemplateDescription,
    TemplateName,
    TemplateRail
} from './styles';

export type TemplateGalleryProps = {
    selectedId: string;
    onSelect: (id: string) => void;
};

// Gallery buttons expose the full definition as their accessible name and pressed state.
export const TemplateGallery: React.FC<TemplateGalleryProps> = ({
    selectedId,
    onSelect
}) => (
    <TemplateRail
        aria-label="Resume templates"
        className="resume-dashboard__gallery resume-dashboard__chrome"
        data-dashboard-chrome="template-gallery"
    >
        <RailHeading>Resume designs</RailHeading>
        <RailSummary>
            Choose from {RESUME_TEMPLATES.length} print-ready layouts. Your selection is saved
            automatically.
        </RailSummary>

        {RESUME_TEMPLATES.map((template) => {
            const selected = template.id === selectedId;

            return (
                <TemplateCard
                    key={template.id}
                    type="button"
                    active={selected}
                    accent={template.accent}
                    aria-pressed={selected}
                    data-template-card={template.id}
                    onClick={() => onSelect(template.id)}
                >
                    <TemplateCardTop>
                        <TemplateName>{template.name}</TemplateName>
                        <AccentSwatch
                            aria-hidden="true"
                            accent={template.accent}
                            data-accent={template.accent}
                        />
                    </TemplateCardTop>
                    <TemplateCategory>{template.category}</TemplateCategory>
                    <TemplateDescription>{template.description}</TemplateDescription>
                </TemplateCard>
            );
        })}
    </TemplateRail>
);

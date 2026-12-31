import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { standardResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const StandardResume = standardResume();

const DocumentPrint = documentPrint({
    content: <StandardResume>{'Testing content'}</StandardResume>
});

const CoverLetter = React.memo(() => {
    // TODO Design the cover letter
    return <>{'this is a cover letter'}</>;
});

// This is configuration
const meta: Meta = {
    title: 'React/Pages/Resume/Standard',
    // Setting the component
    component: React.memo((args) => {
        const { isCoverLetter } = args;
        const resumeProps = {
            children: isCoverLetter ? <CoverLetter /> : null
        };

        const props = {
            content: <StandardResume {...resumeProps} />
        };

        return <DocumentPrint {...props} />;
    })
};

export default meta;

configureStoryControls(meta, {
    isCoverLetter: false
});

// Storybook
export const Standard = asTestStory(async () => {
    // Add in test later
});

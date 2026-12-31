import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { cobaltEdgeResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const CobaltEdgeResume = cobaltEdgeResume();

// This is configuration
const meta: Meta = {
    title: 'React/Pages/Resume/Modern/CobaltEdge',
    // Setting the component
    component: documentPrint({
        content: <CobaltEdgeResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No need
});

// Storybook
export const CobaltEdge = asTestStory(async () => {
    // Add in test later
});

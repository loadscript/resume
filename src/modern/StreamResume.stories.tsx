import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { streamResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const StreamResume = streamResume();

// This is configuration
const meta: Meta = {
    title: 'React/Pages/Resume/Stream',
    // Setting the component
    component: documentPrint({
        content: <StreamResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No need
});

// Storybook
export const Stream = asTestStory(async () => {
    // Add in test later
});

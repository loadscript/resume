import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { compactMonoResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const CompactMonoResume = compactMonoResume();

const meta: Meta = {
    title: 'React/Pages/Resume/Classic/CompactMono',
    component: documentPrint({
        content: <CompactMonoResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No need
});

export const CompactMono = asTestStory(async () => {
    // Add in test later
});

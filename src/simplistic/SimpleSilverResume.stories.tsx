import { Meta } from '@storybook/react';
import { asTestStory, configureStoryControls } from '@presource/test';
import { simpleSilverResume } from '@loadscript/resume';
import { documentPrint } from '@reloaded/headless';
import React from 'react';

const SimpleSilverResume = simpleSilverResume();

const meta: Meta = {
    title: 'React/Pages/Resume/SimpleSilver',
    component: documentPrint({
        content: <SimpleSilverResume />
    })
};

export default meta;

configureStoryControls(meta, {
    // No controls needed
});

export const SimpleSilver = asTestStory(async () => {
    // Add tests later
});

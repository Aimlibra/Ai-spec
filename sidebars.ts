import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  // Manual sidebar configuration for our AI/Spec-driven book
  tutorialSidebar: [
    {
      type: 'category',
      label: 'Introduction',
      items: ['introduction/intro'],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Specification-Driven Development',
      items: [
        'specification-driven-development/overview',
        'specification-driven-development/benefits',
        'specification-driven-development/tools',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'AI Integration',
      items: [
        'ai-integration/fundamentals',
        'ai-integration/workflows',
        'ai-integration/use-cases',
      ],
      collapsed: false,
    },
    {
      type: 'category',
      label: 'Advanced Topics',
      items: [
        'advanced-topics/automation',
        'advanced-topics/best-practices',
      ],
      collapsed: false,
    },
  ],
};

export default sidebars;

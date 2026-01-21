// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// GitHub Pages configuration
// For user/org sites (username.github.io): site = 'https://username.github.io', base = '/'
// For project sites: site = 'https://username.github.io', base = '/repo-name'
const GITHUB_USER = 'stuffbucket';
const REPO_NAME = 'typos';
const IS_USER_SITE = false; // Set to true if this is username.github.io

export default defineConfig({
  site: `https://${GITHUB_USER}.github.io`,
  base: IS_USER_SITE ? '/' : `/${REPO_NAME}`,
  integrations: [
    starlight({
      title: 'Typos',
      description: 'A curated collection of design resources for developers and designers',
      favicon: '/favicon.svg',
      lastUpdated: true,
      customCss: ['./src/styles/tokens.css'],
      editLink: {
        baseUrl: `https://github.com/${GITHUB_USER}/${REPO_NAME}/edit/main/`,
      },
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: `https://github.com/${GITHUB_USER}/${REPO_NAME}`,
        },
      ],
      head: [
        {
          tag: 'meta',
          attrs: {
            property: 'og:type',
            content: 'website',
          },
        },
      ],
      tableOfContents: {
        minHeadingLevel: 2,
        maxHeadingLevel: 4,
      },
      sidebar: [
        {
          label: 'Home',
          items: [{ label: 'Introduction', slug: 'index' }],
        },
        {
          label: 'Resources',
          items: [
            { label: 'Typography', slug: 'typography' },
            { label: 'CSS', slug: 'css' },
            { label: 'Icons & Illustration', slug: 'icons' },
            { label: 'Figma to Code', slug: 'figma' },
            { label: 'Components', slug: 'components' },
            { label: 'Design Systems', slug: 'systems' },
            { label: 'Layout', slug: 'layout' },
            { label: 'Portfolios', slug: 'portfolios' },
            { label: 'Video Generation', slug: 'video' },
          ],
        },
      ],
    }),
  ],
});

import { defineSilarhiDocs } from '@silarhi/docs-kit'

export default defineSilarhiDocs({
    slug: 'qif-library',
    title: 'QIF Library',
    description: 'A PHP library to parse and write QIF (Quicken Interchange Format) files.',
    sidebar: [
        { label: 'Getting started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'Guides', items: [{ autogenerate: { directory: 'guides' } }] },
        { label: 'Reference', items: [{ autogenerate: { directory: 'reference' } }] },
        { label: 'Upgrading', items: [{ autogenerate: { directory: 'upgrading' } }] },
    ],
    // The upgrade notes were a single page before they got one page per major
    astro: { redirects: { '/upgrading': '/upgrading/4-x/' } },
})

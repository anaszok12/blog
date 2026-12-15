// Site wide settings. Change these values to update the whole site.
export const SITE = {
  title: 'anaszok',
  name: 'Anas Zokronain',
  initials: 'AZ',
  role: 'structural & BIM engineer',
  description: 'Notes on BIM, content management and structural engineering.',
  author: 'Anas Zokronain',
  email: 'anaszok.work@gmail.com',
  github: 'https://github.com/anaszok12',
  // Social links shown on the home page, contact page and footer
  socials: [
    { name: 'linkedin', label: 'LinkedIn', handle: 'in/anaszok', url: 'https://www.linkedin.com/in/anaszok/' },
    { name: 'threads', label: 'Threads', handle: '@rkzsna', url: 'https://www.threads.com/@rkzsna' },
    { name: 'github', label: 'GitHub', handle: 'anaszok12', url: 'https://github.com/anaszok12' },
  ] as const,
  locale: 'en-MY',              // language tag: English, Malaysia
  ogImage: '/og.png',            // default preview image when a link is shared
  // Paste the code from Google Search Console here (only the content="..." part)
  googleVerification: 'wjiG_uYUonU0V1BO_BqgtnrgN_F4BO_xyxzOkoHPJV8',
  topics: ['BIM', 'Content management', 'Structural engineering'],
  // Optional "Currently" box in the right column. Add short lines, for example 'Learning: pyRevit buttons'.
  // Leave the list empty and the box is hidden.
  currently: [] as string[],
  // Software shown in the "Tools I use" section
  tools: ['Revit', 'AutoCAD', 'Navisworks', 'Dynamo', 'Bluebeam', 'Revizto'],
};
